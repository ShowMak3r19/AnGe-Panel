package panel

import (
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"os"
	"path"
	"path/filepath"
	"regexp"
	"strings"
	"sync"
	"time"

	"github.com/gin-gonic/gin"
)

const (
	maxIconProxyURLBytes   = 2048
	maxIconProxyBodyBytes  = 2 * 1024 * 1024 // 2MB
	iconProxyMutableTTL    = 30 * 24 * time.Hour
	iconProxyMaxConcurrent = 6
	iconProxyMaxRedirects  = 5
)

var (
	iconCacheDir = "./database/icon-cache"

	iconProxySem = make(chan struct{}, iconProxyMaxConcurrent)

	iconProxyInflightMu sync.Mutex
	iconProxyInflight   = map[string]*iconFetchCall{}

	iconProxySafeClient = newIconProxyHTTPClient(true)
	iconProxyEnvClient  = newIconProxyHTTPClient(false)

	gitCommitSHARegex = regexp.MustCompile(`^[0-9a-fA-F]{40}$`)
)

type iconCacheMeta struct {
	ContentType string `json:"contentType"`
	SourceURL   string `json:"sourceUrl"`
	CachedAt    int64  `json:"cachedAt"`
}

type iconFetchCall struct {
	done        chan struct{}
	data        []byte
	contentType string
	err         error
}

// ProxyIcon 同源代理并持久化缓存远程图标，解决浏览器直连 GitHub Raw 并发破图问题
func (a *ItemIcon) ProxyIcon(c *gin.Context) {
	rawURL := strings.TrimSpace(c.Query("url"))
	parsed, err := validateProxyIconURL(rawURL)
	if err != nil {
		c.Status(http.StatusBadRequest)
		return
	}

	normalizedURL := parsed.String()
	cacheKey := hashProxyIconKey(normalizedURL)
	immutable := isImmutableIconURL(parsed)

	// 1. 优先命中磁盘缓存
	if data, meta, ok := readIconDiskCache(cacheKey); ok {
		fresh := immutable || time.Since(time.Unix(meta.CachedAt, 0)) < iconProxyMutableTTL
		if fresh {
			serveCachedIcon(c, data, meta.ContentType, cacheKey, immutable, "HIT")
			return
		}
		// 缓存过期时尝试刷新，若回源失败则降级返回旧缓存
		if refreshed, ct, fetchErr := fetchAndCacheIcon(c.Request.Context(), cacheKey, normalizedURL); fetchErr == nil {
			serveCachedIcon(c, refreshed, ct, cacheKey, immutable, "REFRESH")
			return
		}
		serveCachedIcon(c, data, meta.ContentType, cacheKey, immutable, "STALE")
		return
	}

	// 2. 未命中则走并发去重回源并落盘
	data, contentType, err := fetchAndCacheIcon(c.Request.Context(), cacheKey, normalizedURL)
	if err != nil {
		c.Status(http.StatusBadGateway)
		return
	}

	serveCachedIcon(c, data, contentType, cacheKey, immutable, "MISS")
}

func serveCachedIcon(c *gin.Context, data []byte, contentType, cacheKey string, immutable bool, cacheStatus string) {
	etag := fmt.Sprintf(`"%s-%d"`, cacheKey[:16], len(data))
	c.Header("ETag", etag)
	c.Header("X-Icon-Cache", cacheStatus)
	c.Header("X-Content-Type-Options", "nosniff")
	c.Header("Content-Security-Policy", "default-src 'none'; sandbox")
	if immutable {
		c.Header("Cache-Control", "public, max-age=31536000, immutable")
	} else {
		c.Header("Cache-Control", "public, max-age=604800, stale-while-revalidate=2592000")
	}

	if match := strings.TrimSpace(c.GetHeader("If-None-Match")); match != "" && match == etag {
		c.Status(http.StatusNotModified)
		return
	}

	c.Data(http.StatusOK, contentType, data)
}

func fetchAndCacheIcon(ctx context.Context, cacheKey, rawURL string) ([]byte, string, error) {
	iconProxyInflightMu.Lock()
	if call, exists := iconProxyInflight[cacheKey]; exists {
		iconProxyInflightMu.Unlock()
		select {
		case <-call.done:
			return call.data, call.contentType, call.err
		case <-ctx.Done():
			return nil, "", ctx.Err()
		}
	}

	call := &iconFetchCall{done: make(chan struct{})}
	iconProxyInflight[cacheKey] = call
	iconProxyInflightMu.Unlock()

	defer func() {
		iconProxyInflightMu.Lock()
		delete(iconProxyInflight, cacheKey)
		iconProxyInflightMu.Unlock()
		close(call.done)
	}()

	// 使用独立超时上下文，避免单个请求取消拖垮其他等待同源回源的请求
	fetchCtx, cancel := context.WithTimeout(context.Background(), 25*time.Second)
	defer cancel()

	// 限制回源并发数，防止冷缓存瞬间爆发打垮代理或触发限流
	select {
	case iconProxySem <- struct{}{}:
		defer func() { <-iconProxySem }()
	case <-fetchCtx.Done():
		call.err = fetchCtx.Err()
		return nil, "", call.err
	}

	// 排队期间可能已落盘，再检查一次
	if data, meta, ok := readIconDiskCache(cacheKey); ok {
		call.data = data
		call.contentType = meta.ContentType
		return call.data, call.contentType, nil
	}

	candidates := buildIconCandidateURLs(rawURL)
	var lastErr error
	for idx, target := range candidates {
		if idx > 0 {
			select {
			case <-time.After(250 * time.Millisecond):
			case <-fetchCtx.Done():
				call.err = fetchCtx.Err()
				return nil, "", call.err
			}
		}

		data, ct, err := downloadRemoteIcon(fetchCtx, target)
		if err == nil {
			_ = writeIconDiskCache(cacheKey, rawURL, ct, data)
			call.data = data
			call.contentType = ct
			return data, ct, nil
		}
		lastErr = err
	}

	if lastErr == nil {
		lastErr = errors.New("icon fetch failed")
	}
	call.err = lastErr
	return nil, "", lastErr
}

func validateProxyIconURL(rawURL string) (*url.URL, error) {
	if rawURL == "" || len(rawURL) > maxIconProxyURLBytes {
		return nil, errors.New("invalid url length")
	}
	parsed, err := url.Parse(rawURL)
	if err != nil {
		return nil, err
	}
	scheme := strings.ToLower(parsed.Scheme)
	if scheme != "http" && scheme != "https" {
		return nil, errors.New("unsupported scheme")
	}
	if parsed.Host == "" || parsed.User != nil {
		return nil, errors.New("invalid host")
	}

	host := strings.ToLower(strings.TrimSuffix(parsed.Hostname(), "."))
	if host == "" || host == "localhost" || strings.HasSuffix(host, ".local") || strings.HasSuffix(host, ".localhost") || strings.HasSuffix(host, ".internal") {
		return nil, errors.New("restricted host")
	}

	if ip := net.ParseIP(host); ip != nil && isRestrictedProxyIP(ip) {
		return nil, errors.New("restricted ip")
	}

	return parsed, nil
}

func isRestrictedProxyIP(ip net.IP) bool {
	if ip == nil {
		return true
	}
	if ip.IsLoopback() || ip.IsPrivate() || ip.IsLinkLocalUnicast() || ip.IsLinkLocalMulticast() || ip.IsMulticast() || ip.IsUnspecified() {
		return true
	}
	if ip4 := ip.To4(); ip4 != nil {
		// 0.0.0.0/8
		if ip4[0] == 0 {
			return true
		}
		// 100.64.0.0/10 (CGNAT)
		if ip4[0] == 100 && ip4[1] >= 64 && ip4[1] <= 127 {
			return true
		}
	}
	return false
}

func isImmutableIconURL(u *url.URL) bool {
	if u == nil {
		return false
	}
	host := strings.ToLower(u.Hostname())
	if host == "raw.githubusercontent.com" {
		parts := strings.SplitN(strings.TrimPrefix(u.Path, "/"), "/", 4)
		if len(parts) == 4 && gitCommitSHARegex.MatchString(parts[2]) {
			return true
		}
	}
	if host == "cdn.jsdelivr.net" || host == "fastly.jsdelivr.net" {
		if strings.Contains(u.Path, "@") {
			atIdx := strings.Index(u.Path, "@")
			rest := u.Path[atIdx+1:]
			slashIdx := strings.Index(rest, "/")
			if slashIdx > 0 && gitCommitSHARegex.MatchString(rest[:slashIdx]) {
				return true
			}
		}
	}
	return false
}

func buildIconCandidateURLs(rawURL string) []string {
	candidates := []string{rawURL}
	parsed, err := url.Parse(rawURL)
	if err != nil {
		return append(candidates, rawURL)
	}

	if strings.EqualFold(parsed.Hostname(), "raw.githubusercontent.com") {
		if owner, repo, ref, filePath, ok := parseGitHubRawPath(parsed.Path); ok {
			jsDelivrPath := fmt.Sprintf("/gh/%s/%s@%s/%s", owner, repo, ref, filePath)
			candidates = append(candidates,
				"https://cdn.jsdelivr.net"+jsDelivrPath,
				"https://fastly.jsdelivr.net"+jsDelivrPath,
			)
		}
	}

	// 末尾再给原地址一次重试，兜底瞬时网络抖动
	candidates = append(candidates, rawURL)
	return candidates
}

func parseGitHubRawPath(urlPath string) (owner, repo, ref, filePath string, ok bool) {
	trimmed := strings.TrimPrefix(urlPath, "/")
	parts := strings.SplitN(trimmed, "/", 4)
	if len(parts) < 4 {
		return "", "", "", "", false
	}
	owner, repo, ref, filePath = parts[0], parts[1], parts[2], parts[3]
	if owner == "" || repo == "" || ref == "" || filePath == "" {
		return "", "", "", "", false
	}
	// 兼容 /owner/repo/refs/heads/main/path 格式
	if ref == "refs" && strings.HasPrefix(filePath, "heads/") {
		rest := strings.TrimPrefix(filePath, "heads/")
		sub := strings.SplitN(rest, "/", 2)
		if len(sub) == 2 && sub[0] != "" && sub[1] != "" {
			ref = sub[0]
			filePath = sub[1]
		}
	}
	return owner, repo, ref, filePath, true
}

func newIconProxyHTTPClient(useSafeDialer bool) *http.Client {
	dialer := &net.Dialer{
		Timeout:   8 * time.Second,
		KeepAlive: 30 * time.Second,
	}

	transport := &http.Transport{
		Proxy:                 http.ProxyFromEnvironment,
		ForceAttemptHTTP2:     true,
		MaxIdleConns:          32,
		IdleConnTimeout:       60 * time.Second,
		TLSHandshakeTimeout:   8 * time.Second,
		ResponseHeaderTimeout: 10 * time.Second,
		ExpectContinueTimeout: 1 * time.Second,
	}

	if useSafeDialer {
		transport.DialContext = func(ctx context.Context, network, addr string) (net.Conn, error) {
			host, port, err := net.SplitHostPort(addr)
			if err != nil {
				return nil, err
			}
			ips, err := net.DefaultResolver.LookupIPAddr(ctx, host)
			if err != nil {
				return nil, err
			}
			if len(ips) == 0 {
				return nil, errors.New("no ip resolved")
			}
			for _, ipAddr := range ips {
				if isRestrictedProxyIP(ipAddr.IP) {
					return nil, errors.New("resolved restricted ip")
				}
			}
			var lastErr error
			for _, ipAddr := range ips {
				conn, dialErr := dialer.DialContext(ctx, network, net.JoinHostPort(ipAddr.IP.String(), port))
				if dialErr == nil {
					return conn, nil
				}
				lastErr = dialErr
			}
			return nil, lastErr
		}
	} else {
		transport.DialContext = dialer.DialContext
	}

	return &http.Client{
		Transport: transport,
		Timeout:   15 * time.Second,
		CheckRedirect: func(req *http.Request, via []*http.Request) error {
			if len(via) >= iconProxyMaxRedirects {
				return errors.New("too many redirects")
			}
			_, err := validateProxyIconURL(req.URL.String())
			return err
		},
	}
}

func downloadRemoteIcon(ctx context.Context, targetURL string) ([]byte, string, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, targetURL, nil)
	if err != nil {
		return nil, "", err
	}
	req.Header.Set("User-Agent", "Mozilla/5.0 (compatible; Navio-IconProxy/1.0)")
	req.Header.Set("Accept", "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8")

	// 若环境变量配置了代理（如 NAS 内网代理），需允许连接代理地址；直连时启用 DNS 防 SSRF 校验
	proxyURL, _ := http.ProxyFromEnvironment(req)
	client := iconProxySafeClient
	if proxyURL != nil {
		client = iconProxyEnvClient
	}

	resp, err := client.Do(req)
	if err != nil {
		return nil, "", err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, "", fmt.Errorf("upstream status %d", resp.StatusCode)
	}

	body, err := io.ReadAll(io.LimitReader(resp.Body, maxIconProxyBodyBytes+1))
	if err != nil {
		return nil, "", err
	}
	if len(body) == 0 || len(body) > maxIconProxyBodyBytes {
		return nil, "", errors.New("invalid image size")
	}

	ct, ok := detectValidImageContentType(resp.Header.Get("Content-Type"), body, targetURL)
	if !ok {
		return nil, "", errors.New("unsupported content type")
	}

	return body, ct, nil
}

func detectValidImageContentType(headerCT string, body []byte, rawURL string) (string, bool) {
	if len(body) == 0 {
		return "", false
	}

	// ICO / CUR 魔数
	if len(body) >= 4 && body[0] == 0x00 && body[1] == 0x00 && (body[2] == 0x01 || body[2] == 0x02) && body[3] == 0x00 {
		return "image/x-icon", true
	}

	sniffed := strings.ToLower(strings.TrimSpace(strings.Split(http.DetectContentType(body), ";")[0]))
	switch sniffed {
	case "image/png", "image/jpeg", "image/gif", "image/webp", "image/x-icon", "image/vnd.microsoft.icon", "image/bmp":
		return sniffed, true
	}

	// AVIF (ISO BMFF ftypavif)
	if len(body) >= 12 && string(body[4:8]) == "ftyp" && (bytes.Contains(body[8:12], []byte("avif")) || bytes.Contains(body[8:12], []byte("avis"))) {
		return "image/avif", true
	}

	// SVG 校验（排除 HTML 错误页）
	lowerHeader := strings.ToLower(headerCT)
	urlExt := strings.ToLower(path.Ext(strings.Split(rawURL, "?")[0]))
	if strings.Contains(lowerHeader, "image/svg+xml") || urlExt == ".svg" {
		sampleLen := len(body)
		if sampleLen > 512 {
			sampleLen = 512
		}
		trimmed := strings.ToLower(strings.TrimSpace(string(body[:sampleLen])))
		if strings.HasPrefix(trimmed, "<svg") || (strings.HasPrefix(trimmed, "<?xml") && strings.Contains(trimmed, "<svg")) {
			return "image/svg+xml", true
		}
	}

	return "", false
}

func hashProxyIconKey(normalizedURL string) string {
	sum := sha256.Sum256([]byte(normalizedURL))
	return hex.EncodeToString(sum[:])
}

func iconCachePaths(cacheKey string) (binPath, metaPath string) {
	return filepath.Join(iconCacheDir, cacheKey+".bin"), filepath.Join(iconCacheDir, cacheKey+".meta")
}

func readIconDiskCache(cacheKey string) ([]byte, iconCacheMeta, bool) {
	binPath, metaPath := iconCachePaths(cacheKey)
	metaRaw, err := os.ReadFile(metaPath)
	if err != nil {
		return nil, iconCacheMeta{}, false
	}
	var meta iconCacheMeta
	if err := json.Unmarshal(metaRaw, &meta); err != nil || meta.ContentType == "" {
		return nil, iconCacheMeta{}, false
	}
	data, err := os.ReadFile(binPath)
	if err != nil || len(data) == 0 {
		return nil, iconCacheMeta{}, false
	}
	return data, meta, true
}

func writeIconDiskCache(cacheKey, sourceURL, contentType string, data []byte) error {
	if err := os.MkdirAll(iconCacheDir, os.ModePerm); err != nil {
		return err
	}
	binPath, metaPath := iconCachePaths(cacheKey)
	meta := iconCacheMeta{
		ContentType: contentType,
		SourceURL:   sourceURL,
		CachedAt:    time.Now().Unix(),
	}
	metaRaw, err := json.Marshal(meta)
	if err != nil {
		return err
	}
	if err := writeFileAtomic(binPath, data); err != nil {
		return err
	}
	return writeFileAtomic(metaPath, metaRaw)
}

func writeFileAtomic(dst string, data []byte) error {
	dir := filepath.Dir(dst)
	tmp, err := os.CreateTemp(dir, ".icon-*.tmp")
	if err != nil {
		return err
	}
	tmpName := tmp.Name()
	if _, err := tmp.Write(data); err != nil {
		_ = tmp.Close()
		_ = os.Remove(tmpName)
		return err
	}
	if err := tmp.Close(); err != nil {
		_ = os.Remove(tmpName)
		return err
	}
	if err := os.Rename(tmpName, dst); err != nil {
		_ = os.Remove(tmpName)
		return err
	}
	return nil
}
