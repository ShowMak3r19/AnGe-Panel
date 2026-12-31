package panel

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"math"
	"net"
	"net/http"
	"net/url"
	"os"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	"sun-panel/api/api_v1/common/apiReturn"
	"sun-panel/api/api_v1/common/base"
	"sun-panel/global"
	"sun-panel/models"

	"github.com/gin-gonic/gin"
	"github.com/gin-gonic/gin/binding"
)

type LocalOps struct{}

type LocalOpsMetric struct {
	Kind          string  `json:"kind"` // "docker" | "tcp"
	ContainerName string  `json:"containerName,omitempty"`
	Image         string  `json:"image,omitempty"`
	State         string  `json:"state"` // "running" | "stopped" | "restarting" | "missing" | "online" | "offline"
	StatusText    string  `json:"statusText,omitempty"`
	Online        bool    `json:"online"`
	CpuPercent    float64 `json:"cpuPercent,omitempty"`
	CpuText       string  `json:"cpuText,omitempty"`
	CpuLevel      string  `json:"cpuLevel,omitempty"` // "ok" | "warn" | "hot"
	MemBytes      uint64  `json:"memBytes,omitempty"`
	MemLimitBytes uint64  `json:"memLimitBytes,omitempty"`
	MemPercent    float64 `json:"memPercent,omitempty"`
	MemText       string  `json:"memText,omitempty"`
	MemDetail     string  `json:"memDetail,omitempty"`
	MemLevel      string  `json:"memLevel,omitempty"` // "ok" | "warn" | "hot"
	NetRxBps      float64 `json:"netRxBps,omitempty"`
	NetTxBps      float64 `json:"netTxBps,omitempty"`
	NetText       string  `json:"netText,omitempty"`
	LatencyMs     int64   `json:"latencyMs,omitempty"`
	LatencyText   string  `json:"latencyText,omitempty"`
	Target        string  `json:"target,omitempty"`
	MatchedBy     string  `json:"matchedBy,omitempty"` // "manual" | "port" | "name" | "tcp"
}

type DockerContainerOption struct {
	Name        string `json:"name"`
	State       string `json:"state"`
	Status      string `json:"status"`
	Image       string `json:"image"`
	NetworkMode string `json:"networkMode"`
	Ports       []int  `json:"ports"`
}

type localOpsMetricsRequest struct {
	ItemIds []uint `json:"itemIds"`
}

type localOpsMetricsResponse struct {
	Metrics         map[string]LocalOpsMetric `json:"metrics"`
	DockerAvailable bool                      `json:"dockerAvailable"`
	WarmingUp       bool                      `json:"warmingUp"`
	RefreshSeconds  int                       `json:"refreshSeconds"`
	UpdatedAt       int64                     `json:"updatedAt"`
}

type dockerPortInfo struct {
	IP          string `json:"IP"`
	PrivatePort int    `json:"PrivatePort"`
	PublicPort  int    `json:"PublicPort"`
	Type        string `json:"Type"`
}

type dockerContainerSummary struct {
	ID         string            `json:"Id"`
	Names      []string          `json:"Names"`
	Image      string            `json:"Image"`
	State      string            `json:"State"`
	Status     string            `json:"Status"`
	Ports      []dockerPortInfo  `json:"Ports"`
	Labels     map[string]string `json:"Labels"`
	HostConfig struct {
		NetworkMode string `json:"NetworkMode"`
	} `json:"HostConfig"`
}

type dockerContainerInfo struct {
	ID             string
	Name           string
	ComposeService string
	Image          string
	State          string
	Status         string
	NetworkMode    string
	PublicPorts    []int
}

type dockerStatsPayload struct {
	CPUStats struct {
		CPUUsage struct {
			TotalUsage  uint64   `json:"total_usage"`
			PercpuUsage []uint64 `json:"percpu_usage"`
		} `json:"cpu_usage"`
		SystemCPUUsage uint64 `json:"system_cpu_usage"`
		OnlineCPUs     uint32 `json:"online_cpus"`
	} `json:"cpu_stats"`
	PreCPUStats struct {
		CPUUsage struct {
			TotalUsage uint64 `json:"total_usage"`
		} `json:"cpu_usage"`
		SystemCPUUsage uint64 `json:"system_cpu_usage"`
	} `json:"precpu_stats"`
	MemoryStats struct {
		Usage uint64            `json:"usage"`
		Limit uint64            `json:"limit"`
		Stats map[string]uint64 `json:"stats"`
	} `json:"memory_stats"`
	Networks map[string]struct {
		RxBytes uint64 `json:"rx_bytes"`
		TxBytes uint64 `json:"tx_bytes"`
	} `json:"networks"`
}

type dockerRawSample struct {
	TotalUsage  uint64
	SystemUsage uint64
	OnlineCPUs  uint32
	RxBytes     uint64
	TxBytes     uint64
	SampledAt   time.Time
}

type cachedContainerStat struct {
	Metric    LocalOpsMetric
	HasCPU    bool
	SampledAt time.Time
}

type cachedTCPProbe struct {
	Online    bool
	LatencyMs int64
	SampledAt time.Time
}

type localOpsCollector struct {
	mu sync.Mutex

	dockerHostOverride string // used in tests

	containers          []dockerContainerInfo
	containersAvailable bool
	containersFetchedAt time.Time

	prevSamples  map[string]dockerRawSample
	statsCache   map[string]cachedContainerStat
	tcpCache     map[string]cachedTCPProbe
	warmupActive bool
}

var defaultLocalOpsCollector = newLocalOpsCollector()

func newLocalOpsCollector() *localOpsCollector {
	return &localOpsCollector{
		prevSamples: make(map[string]dockerRawSample),
		statsCache:  make(map[string]cachedContainerStat),
		tcpCache:    make(map[string]cachedTCPProbe),
	}
}

func (c *localOpsCollector) getConfigValues() (dockerHost string, refreshSec int, tcpTimeout time.Duration, nasHostHint string) {
	dockerHost = strings.TrimSpace(c.dockerHostOverride)
	refreshSec = 8
	tcpTimeout = 1200 * time.Millisecond

	if global.Config != nil {
		if dockerHost == "" {
			dockerHost = strings.TrimSpace(global.Config.GetValueString("monitor", "docker_host"))
		}
		if raw := strings.TrimSpace(global.Config.GetValueStringOrDefault("monitor", "refresh_seconds")); raw != "" {
			if n, err := strconv.Atoi(raw); err == nil && n >= 3 && n <= 120 {
				refreshSec = n
			}
		}
		if raw := strings.TrimSpace(global.Config.GetValueStringOrDefault("monitor", "tcp_probe_timeout_ms")); raw != "" {
			if n, err := strconv.Atoi(raw); err == nil && n >= 200 && n <= 10000 {
				tcpTimeout = time.Duration(n) * time.Millisecond
			}
		}
		nasHostHint = strings.TrimSpace(global.Config.GetValueString("monitor", "nas_host"))
	}

	if dockerHost == "" {
		dockerHost = strings.TrimSpace(os.Getenv("DOCKER_HOST"))
	}
	if dockerHost == "" {
		dockerHost = "unix:///var/run/docker.sock"
	}
	return
}

func buildDockerHTTPClient(dockerHost string, timeout time.Duration) (*http.Client, string, error) {
	host := strings.TrimSpace(dockerHost)
	if host == "" {
		host = "unix:///var/run/docker.sock"
	}

	if strings.HasPrefix(host, "unix://") || strings.HasPrefix(host, "/") {
		sockPath := strings.TrimPrefix(host, "unix://")
		if _, err := os.Stat(sockPath); err != nil {
			return nil, "", err
		}
		dialer := &net.Dialer{Timeout: timeout}
		transport := &http.Transport{
			DialContext: func(ctx context.Context, _, _ string) (net.Conn, error) {
				return dialer.DialContext(ctx, "unix", sockPath)
			},
			DisableKeepAlives: true,
		}
		return &http.Client{Transport: transport, Timeout: timeout}, "http://docker", nil
	}

	if strings.HasPrefix(host, "tcp://") {
		host = "http://" + strings.TrimPrefix(host, "tcp://")
	}
	parsed, err := url.Parse(host)
	if err != nil || (parsed.Scheme != "http" && parsed.Scheme != "https") || parsed.Host == "" {
		return nil, "", errors.New("unsupported docker_host scheme")
	}

	baseURL := strings.TrimRight(parsed.String(), "/")
	return &http.Client{
		Timeout: timeout,
		Transport: &http.Transport{
			DialContext:       (&net.Dialer{Timeout: timeout}).DialContext,
			DisableKeepAlives: true,
		},
	}, baseURL, nil
}

func dockerGETJSON(ctx context.Context, client *http.Client, baseURL, path string, out any) error {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, baseURL+path, nil)
	if err != nil {
		return err
	}
	resp, err := client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return fmt.Errorf("docker api %s returned status %d", path, resp.StatusCode)
	}
	body, err := io.ReadAll(io.LimitReader(resp.Body, 4*1024*1024))
	if err != nil {
		return err
	}
	return json.Unmarshal(body, out)
}

func (c *localOpsCollector) listContainers(ctx context.Context, force bool) ([]dockerContainerInfo, bool) {
	dockerHost, refreshSec, _, _ := c.getConfigValues()
	ttl := time.Duration(refreshSec) * time.Second

	c.mu.Lock()
	if !force && !c.containersFetchedAt.IsZero() && time.Since(c.containersFetchedAt) < ttl {
		res := make([]dockerContainerInfo, len(c.containers))
		copy(res, c.containers)
		avail := c.containersAvailable
		c.mu.Unlock()
		return res, avail
	}
	c.mu.Unlock()

	client, baseURL, err := buildDockerHTTPClient(dockerHost, 2500*time.Millisecond)
	if err != nil {
		c.mu.Lock()
		c.containers = nil
		c.containersAvailable = false
		c.containersFetchedAt = time.Now()
		c.mu.Unlock()
		return nil, false
	}

	var raw []dockerContainerSummary
	if err := dockerGETJSON(ctx, client, baseURL, "/containers/json?all=1", &raw); err != nil {
		c.mu.Lock()
		c.containers = nil
		c.containersAvailable = false
		c.containersFetchedAt = time.Now()
		c.mu.Unlock()
		return nil, false
	}

	list := make([]dockerContainerInfo, 0, len(raw))
	aliveIDs := make(map[string]bool, len(raw))
	for _, item := range raw {
		name := ""
		if len(item.Names) > 0 {
			name = strings.TrimPrefix(strings.TrimSpace(item.Names[0]), "/")
		}
		if name == "" {
			if len(item.ID) >= 12 {
				name = item.ID[:12]
			} else {
				name = item.ID
			}
		}

		portSet := make(map[int]bool)
		ports := make([]int, 0, len(item.Ports))
		for _, p := range item.Ports {
			if p.PublicPort > 0 && !portSet[p.PublicPort] {
				portSet[p.PublicPort] = true
				ports = append(ports, p.PublicPort)
			}
		}
		sort.Ints(ports)

		aliveIDs[item.ID] = true
		list = append(list, dockerContainerInfo{
			ID:             item.ID,
			Name:           name,
			ComposeService: strings.TrimSpace(item.Labels["com.docker.compose.service"]),
			Image:          item.Image,
			State:          strings.ToLower(strings.TrimSpace(item.State)),
			Status:         strings.TrimSpace(item.Status),
			NetworkMode:    strings.ToLower(strings.TrimSpace(item.HostConfig.NetworkMode)),
			PublicPorts:    ports,
		})
	}

	sort.Slice(list, func(i, j int) bool {
		if (list[i].State == "running") != (list[j].State == "running") {
			return list[i].State == "running"
		}
		return strings.ToLower(list[i].Name) < strings.ToLower(list[j].Name)
	})

	c.mu.Lock()
	c.containers = list
	c.containersAvailable = true
	c.containersFetchedAt = time.Now()
	// Prune samples for removed containers
	for id := range c.prevSamples {
		if !aliveIDs[id] {
			delete(c.prevSamples, id)
		}
	}
	for id := range c.statsCache {
		if !aliveIDs[id] {
			delete(c.statsCache, id)
		}
	}
	c.mu.Unlock()

	return list, true
}

func (c *localOpsCollector) fetchContainerStatsBatch(ctx context.Context, targets []dockerContainerInfo) (map[string]LocalOpsMetric, bool) {
	result := make(map[string]LocalOpsMetric, len(targets))
	if len(targets) == 0 {
		return result, false
	}

	dockerHost, refreshSec, _, _ := c.getConfigValues()
	ttl := time.Duration(refreshSec) * time.Second
	now := time.Now()

	toFetch := make([]dockerContainerInfo, 0, len(targets))
	warmingUp := false

	c.mu.Lock()
	for _, ct := range targets {
		if ct.State != "running" {
			result[ct.ID] = buildStoppedDockerMetric(ct)
			continue
		}
		if cached, ok := c.statsCache[ct.ID]; ok && now.Sub(cached.SampledAt) < ttl {
			result[ct.ID] = cached.Metric
			if !cached.HasCPU {
				warmingUp = true
			}
			continue
		}
		toFetch = append(toFetch, ct)
	}
	c.mu.Unlock()

	if len(toFetch) == 0 {
		return result, warmingUp
	}

	client, baseURL, err := buildDockerHTTPClient(dockerHost, 2800*time.Millisecond)
	if err != nil {
		return result, warmingUp
	}

	type fetchOut struct {
		id     string
		metric LocalOpsMetric
		hasCPU bool
		ok     bool
	}

	sem := make(chan struct{}, 8)
	outCh := make(chan fetchOut, len(toFetch))
	var wg sync.WaitGroup

	for _, ct := range toFetch {
		ct := ct
		wg.Add(1)
		go func() {
			defer wg.Done()
			sem <- struct{}{}
			defer func() { <-sem }()

			var payload dockerStatsPayload
			path := fmt.Sprintf("/containers/%s/stats?stream=false&one-shot=true", url.PathEscape(ct.ID))
			if err := dockerGETJSON(ctx, client, baseURL, path, &payload); err != nil {
				outCh <- fetchOut{id: ct.ID, ok: false}
				return
			}

			sampleTime := time.Now()
			metric, hasCPU := c.computeDockerMetric(ct, &payload, sampleTime)
			outCh <- fetchOut{id: ct.ID, metric: metric, hasCPU: hasCPU, ok: true}
		}()
	}

	wg.Wait()
	close(outCh)

	needWarmup := make([]dockerContainerInfo, 0)
	ctByID := make(map[string]dockerContainerInfo, len(toFetch))
	for _, ct := range toFetch {
		ctByID[ct.ID] = ct
	}

	c.mu.Lock()
	for out := range outCh {
		if !out.ok {
			continue
		}
		result[out.id] = out.metric
		c.statsCache[out.id] = cachedContainerStat{
			Metric:    out.metric,
			HasCPU:    out.hasCPU,
			SampledAt: time.Now(),
		}
		if !out.hasCPU {
			warmingUp = true
			if ct, exists := ctByID[out.id]; exists {
				needWarmup = append(needWarmup, ct)
			}
		}
	}
	shouldSpawnWarmup := len(needWarmup) > 0 && !c.warmupActive
	if shouldSpawnWarmup {
		c.warmupActive = true
	}
	c.mu.Unlock()

	// On cold start (no previous CPU sample yet), take one lightweight async follow-up sample
	// after 1.3s so CPU% becomes real without blocking the current HTTP response.
	if shouldSpawnWarmup {
		go func(cts []dockerContainerInfo) {
			defer func() {
				c.mu.Lock()
				c.warmupActive = false
				c.mu.Unlock()
			}()
			time.Sleep(1300 * time.Millisecond)
			bgCtx, cancel := context.WithTimeout(context.Background(), 4*time.Second)
			defer cancel()
			bgClient, bgBase, err := buildDockerHTTPClient(dockerHost, 2500*time.Millisecond)
			if err != nil {
				return
			}
			for _, ct := range cts {
				var payload dockerStatsPayload
				path := fmt.Sprintf("/containers/%s/stats?stream=false&one-shot=true", url.PathEscape(ct.ID))
				if err := dockerGETJSON(bgCtx, bgClient, bgBase, path, &payload); err != nil {
					continue
				}
				metric, hasCPU := c.computeDockerMetric(ct, &payload, time.Now())
				c.mu.Lock()
				c.statsCache[ct.ID] = cachedContainerStat{
					Metric:    metric,
					HasCPU:    hasCPU,
					SampledAt: time.Now(),
				}
				c.mu.Unlock()
			}
		}(needWarmup)
	}

	return result, warmingUp
}

func (c *localOpsCollector) computeDockerMetric(ct dockerContainerInfo, payload *dockerStatsPayload, now time.Time) (LocalOpsMetric, bool) {
	onlineCPUs := payload.CPUStats.OnlineCPUs
	if onlineCPUs == 0 && len(payload.CPUStats.CPUUsage.PercpuUsage) > 0 {
		onlineCPUs = uint32(len(payload.CPUStats.CPUUsage.PercpuUsage))
	}
	if onlineCPUs == 0 {
		onlineCPUs = 1
	}

	var rxBytes, txBytes uint64
	for _, nw := range payload.Networks {
		rxBytes += nw.RxBytes
		txBytes += nw.TxBytes
	}

	cur := dockerRawSample{
		TotalUsage:  payload.CPUStats.CPUUsage.TotalUsage,
		SystemUsage: payload.CPUStats.SystemCPUUsage,
		OnlineCPUs:  onlineCPUs,
		RxBytes:     rxBytes,
		TxBytes:     txBytes,
		SampledAt:   now,
	}

	c.mu.Lock()
	prev, hasPrev := c.prevSamples[ct.ID]
	c.prevSamples[ct.ID] = cur
	c.mu.Unlock()

	cpuPct := 0.0
	hasCPU := false
	var netRxBps, netTxBps float64

	if hasPrev && cur.SystemUsage > prev.SystemUsage && cur.TotalUsage >= prev.TotalUsage {
		cpuDelta := float64(cur.TotalUsage - prev.TotalUsage)
		sysDelta := float64(cur.SystemUsage - prev.SystemUsage)
		cpuPct = (cpuDelta / sysDelta) * float64(onlineCPUs) * 100.0
		hasCPU = true

		elapsed := cur.SampledAt.Sub(prev.SampledAt).Seconds()
		if elapsed >= 0.3 {
			if cur.RxBytes >= prev.RxBytes {
				netRxBps = float64(cur.RxBytes-prev.RxBytes) / elapsed
			}
			if cur.TxBytes >= prev.TxBytes {
				netTxBps = float64(cur.TxBytes-prev.TxBytes) / elapsed
			}
		}
	} else if payload.PreCPUStats.SystemCPUUsage > 0 && cur.SystemUsage > payload.PreCPUStats.SystemCPUUsage && cur.TotalUsage >= payload.PreCPUStats.CPUUsage.TotalUsage {
		cpuDelta := float64(cur.TotalUsage - payload.PreCPUStats.CPUUsage.TotalUsage)
		sysDelta := float64(cur.SystemUsage - payload.PreCPUStats.SystemCPUUsage)
		cpuPct = (cpuDelta / sysDelta) * float64(onlineCPUs) * 100.0
		hasCPU = true
	}

	if cpuPct < 0 || math.IsNaN(cpuPct) || math.IsInf(cpuPct, 0) {
		cpuPct = 0
	}
	cpuPct = math.Round(cpuPct*10) / 10

	memUsed := calcDockerMemoryUsed(payload.MemoryStats.Usage, payload.MemoryStats.Stats)
	memLimit := payload.MemoryStats.Limit
	memPct := 0.0
	if memLimit > 0 {
		memPct = math.Round((float64(memUsed)/float64(memLimit))*1000) / 10
	}

	targetPort := ""
	if len(ct.PublicPorts) > 0 {
		targetPort = fmt.Sprintf(":%d", ct.PublicPorts[0])
	}

	return LocalOpsMetric{
		Kind:          "docker",
		ContainerName: ct.Name,
		Image:         ct.Image,
		State:         "running",
		StatusText:    formatContainerStatusCN(ct.State, ct.Status),
		Online:        true,
		CpuPercent:    cpuPct,
		CpuText:       formatCompactCPU(cpuPct),
		CpuLevel:      classifyCPULevel(cpuPct),
		MemBytes:      memUsed,
		MemLimitBytes: memLimit,
		MemPercent:    memPct,
		MemText:       formatCompactBytes(memUsed),
		MemDetail:     formatMemoryDetail(memUsed, memLimit, memPct),
		MemLevel:      classifyMemLevel(memUsed, memLimit, memPct),
		NetRxBps:      netRxBps,
		NetTxBps:      netTxBps,
		NetText:       formatNetRate(netRxBps, netTxBps),
		Target:        targetPort,
	}, hasCPU
}

func buildStoppedDockerMetric(ct dockerContainerInfo) LocalOpsMetric {
	state := "stopped"
	if ct.State == "restarting" {
		state = "restarting"
	}
	targetPort := ""
	if len(ct.PublicPorts) > 0 {
		targetPort = fmt.Sprintf(":%d", ct.PublicPorts[0])
	}
	return LocalOpsMetric{
		Kind:          "docker",
		ContainerName: ct.Name,
		Image:         ct.Image,
		State:         state,
		StatusText:    formatContainerStatusCN(ct.State, ct.Status),
		Online:        false,
		Target:        targetPort,
	}
}

func calcDockerMemoryUsed(usage uint64, stats map[string]uint64) uint64 {
	var cache uint64
	if stats != nil {
		if v, ok := stats["inactive_file"]; ok {
			cache = v
		} else if v, ok := stats["total_inactive_file"]; ok {
			cache = v
		} else if v, ok := stats["cache"]; ok {
			cache = v
		}
	}
	if usage > cache {
		return usage - cache
	}
	return 0
}

func formatCompactCPU(cpu float64) string {
	if cpu >= 100 {
		return fmt.Sprintf("%.0f%%", cpu)
	}
	return fmt.Sprintf("%.1f%%", cpu)
}

func formatCompactBytes(bytes uint64) string {
	const (
		KB = 1024.0
		MB = 1024.0 * 1024.0
		GB = 1024.0 * 1024.0 * 1024.0
	)
	b := float64(bytes)
	switch {
	case b >= GB:
		g := b / GB
		if g >= 100 {
			return fmt.Sprintf("%.0fG", g)
		}
		return fmt.Sprintf("%.1fG", g)
	case b >= MB:
		return fmt.Sprintf("%.0fM", math.Round(b/MB))
	case b >= KB:
		return fmt.Sprintf("%.0fK", math.Round(b/KB))
	default:
		return "0M"
	}
}

func formatMemoryDetail(used, limit uint64, pct float64) string {
	usedStr := formatCompactBytes(used)
	// Hide absurd cgroup "unlimited" limits (>= 1 TiB)
	const oneTiB = 1024 * 1024 * 1024 * 1024
	if limit == 0 || limit >= oneTiB {
		return usedStr
	}
	return fmt.Sprintf("%s / %s (%.0f%%)", usedStr, formatCompactBytes(limit), pct)
}

func formatNetRate(rxBps, txBps float64) string {
	peak := rxBps
	arrow := "↓"
	if txBps > rxBps {
		peak = txBps
		arrow = "↑"
	}
	if peak < 512 {
		return "空闲"
	}
	const (
		KB = 1024.0
		MB = 1024.0 * 1024.0
	)
	if peak >= MB {
		return fmt.Sprintf("%s %.1fM/s", arrow, peak/MB)
	}
	return fmt.Sprintf("%s %.0fK/s", arrow, peak/KB)
}

func classifyCPULevel(cpu float64) string {
	switch {
	case cpu >= 80:
		return "hot"
	case cpu >= 35:
		return "warn"
	default:
		return "ok"
	}
}

func classifyMemLevel(used, limit uint64, pct float64) string {
	const (
		threeGiB = 3 * 1024 * 1024 * 1024
		sixGiB   = 6 * 1024 * 1024 * 1024
		capLimit = 64 * 1024 * 1024 * 1024
	)
	if limit > 0 && limit < capLimit {
		switch {
		case pct >= 88:
			return "hot"
		case pct >= 75:
			return "warn"
		default:
			return "ok"
		}
	}
	switch {
	case used >= sixGiB:
		return "hot"
	case used >= threeGiB:
		return "warn"
	default:
		return "ok"
	}
}

func formatContainerStatusCN(state, rawStatus string) string {
	s := strings.TrimSpace(rawStatus)
	switch state {
	case "running":
		if strings.HasPrefix(s, "Up ") {
			return "运行 " + compactDockerDuration(strings.TrimPrefix(s, "Up "))
		}
		return "运行中"
	case "restarting":
		return "重启中"
	case "paused":
		return "已暂停"
	default:
		if s != "" {
			return "已停止 · " + s
		}
		return "已停止"
	}
}

func compactDockerDuration(s string) string {
	// Strip health suffix like "(healthy)" for concise display
	if idx := strings.Index(s, "("); idx > 0 {
		s = strings.TrimSpace(s[:idx])
	}
	replacer := strings.NewReplacer(
		"About an hour", "1小时",
		"About a minute", "1分钟",
		"Less than a second", "<1秒",
		" seconds", "秒",
		" second", "秒",
		" minutes", "分钟",
		" minute", "分钟",
		" hours", "小时",
		" hour", "小时",
		" days", "天",
		" day", "天",
		" weeks", "周",
		" week", "周",
		" months", "个月",
		" month", "个月",
	)
	return strings.TrimSpace(replacer.Replace(s))
}

func (c *localOpsCollector) probeTCPBatch(ctx context.Context, addrs []string) map[string]cachedTCPProbe {
	result := make(map[string]cachedTCPProbe, len(addrs))
	if len(addrs) == 0 {
		return result
	}

	_, refreshSec, timeout, _ := c.getConfigValues()
	ttl := time.Duration(refreshSec) * time.Second
	now := time.Now()

	unique := make([]string, 0, len(addrs))
	seen := make(map[string]bool, len(addrs))

	c.mu.Lock()
	for _, addr := range addrs {
		if addr == "" || seen[addr] {
			continue
		}
		seen[addr] = true
		if cached, ok := c.tcpCache[addr]; ok && now.Sub(cached.SampledAt) < ttl {
			result[addr] = cached
			continue
		}
		unique = append(unique, addr)
	}
	c.mu.Unlock()

	if len(unique) == 0 {
		return result
	}

	type probeRes struct {
		addr string
		res  cachedTCPProbe
	}

	sem := make(chan struct{}, 8)
	outCh := make(chan probeRes, len(unique))
	var wg sync.WaitGroup

	for _, addr := range unique {
		addr := addr
		wg.Add(1)
		go func() {
			defer wg.Done()
			sem <- struct{}{}
			defer func() { <-sem }()

			dialer := &net.Dialer{Timeout: timeout}
			start := time.Now()
			conn, err := dialer.DialContext(ctx, "tcp", addr)
			elapsed := time.Since(start).Milliseconds()
			if elapsed < 1 {
				elapsed = 1
			}
			online := err == nil
			if conn != nil {
				_ = conn.Close()
			}
			outCh <- probeRes{
				addr: addr,
				res: cachedTCPProbe{
					Online:    online,
					LatencyMs: elapsed,
					SampledAt: time.Now(),
				},
			}
		}()
	}

	wg.Wait()
	close(outCh)

	c.mu.Lock()
	for pr := range outCh {
		result[pr.addr] = pr.res
		c.tcpCache[pr.addr] = pr.res
	}
	c.mu.Unlock()

	return result
}

func parseEndpointFromURL(raw string) (host string, port int, scheme string) {
	s := strings.TrimSpace(raw)
	if s == "" {
		return "", 0, ""
	}
	if !strings.Contains(s, "://") {
		s = "http://" + s
	}
	u, err := url.Parse(s)
	if err != nil || u.Host == "" {
		return "", 0, ""
	}
	host = strings.ToLower(strings.TrimSpace(u.Hostname()))
	scheme = strings.ToLower(strings.TrimSpace(u.Scheme))
	if pStr := u.Port(); pStr != "" {
		if p, err := strconv.Atoi(pStr); err == nil && p > 0 && p <= 65535 {
			port = p
		}
	} else {
		switch scheme {
		case "https":
			port = 443
		case "http":
			port = 80
		}
	}
	return host, port, scheme
}

func isPrivateIPHost(host string) bool {
	ip := net.ParseIP(strings.TrimSpace(host))
	if ip == nil {
		return false
	}
	return ip.IsPrivate() || ip.IsLoopback() || ip.IsLinkLocalUnicast()
}

func isLocalProbeHost(host string) bool {
	h := strings.ToLower(strings.TrimSpace(host))
	if h == "" {
		return false
	}
	if isPrivateIPHost(h) {
		return true
	}
	return h == "localhost" || strings.HasSuffix(h, ".local") || strings.HasSuffix(h, ".lan") || strings.HasSuffix(h, ".internal")
}

func detectNASHosts(items []models.ItemIcon, containers []dockerContainerInfo, requestHost, hint string) map[string]bool {
	hosts := map[string]bool{
		"localhost":            true,
		"127.0.0.1":            true,
		"::1":                  true,
		"host.docker.internal": true,
	}

	for _, part := range strings.Split(hint, ",") {
		if h := strings.ToLower(strings.TrimSpace(part)); h != "" {
			hosts[h] = true
		}
	}

	if reqHost := strings.TrimSpace(requestHost); reqHost != "" {
		h, _, _ := parseEndpointFromURL("http://" + reqHost)
		if isPrivateIPHost(h) {
			hosts[h] = true
		}
	}

	// Infer NAS IP from local items hitting high published Docker ports (>= 1024)
	dockerPorts := make(map[int]bool)
	for _, ct := range containers {
		for _, p := range ct.PublicPorts {
			if p >= 1024 {
				dockerPorts[p] = true
			}
		}
	}

	ipVotes := make(map[string]int)
	for _, it := range items {
		for _, raw := range []string{it.LanUrl, it.Url} {
			h, p, _ := parseEndpointFromURL(raw)
			if isPrivateIPHost(h) && dockerPorts[p] {
				ipVotes[h]++
				break
			}
		}
	}

	maxVotes := 0
	topIP := ""
	for ip, cnt := range ipVotes {
		if cnt >= 2 {
			hosts[ip] = true
		}
		if cnt > maxVotes {
			maxVotes = cnt
			topIP = ip
		}
	}
	if topIP != "" && maxVotes > 0 {
		hosts[topIP] = true
	}

	return hosts
}

func normalizeMatchToken(s string) string {
	s = strings.ToLower(strings.TrimSpace(s))
	var b strings.Builder
	for _, r := range s {
		if (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') {
			b.WriteRune(r)
		}
	}
	return b.String()
}

func stripTrailingVersionDigits(token string) string {
	// e.g., "emby4" -> "emby", "mpv2" -> "mpv", "ysplivev94" -> "ysplive"
	t := strings.TrimRight(token, "0123456789")
	if len(t) >= 3 && strings.HasSuffix(t, "v") && len(t) < len(token) {
		t = t[:len(t)-1]
	}
	if len(t) < 3 {
		return token
	}
	return t
}

func expandShortAlias(tok string) string {
	switch tok {
	case "qb":
		return "qbittorrent"
	case "tr":
		return "transmission"
	case "mp":
		return "moviepilot"
	default:
		return tok
	}
}

func scoreContainerNameMatch(item models.ItemIcon, ct dockerContainerInfo) int {
	candidates := []string{
		expandShortAlias(normalizeMatchToken(item.Title)),
	}
	// Also inspect subdomain of public URL (e.g. emby.example.com -> emby)
	if h, _, _ := parseEndpointFromURL(item.Url); h != "" && net.ParseIP(h) == nil {
		parts := strings.Split(h, ".")
		if len(parts) >= 3 {
			candidates = append(candidates, expandShortAlias(normalizeMatchToken(parts[0])))
		}
	}

	ctTokens := []string{normalizeMatchToken(ct.Name)}
	if ct.ComposeService != "" {
		ctTokens = append(ctTokens, normalizeMatchToken(ct.ComposeService))
	}

	best := 0
	for _, cand := range candidates {
		if len(cand) < 3 {
			continue
		}
		candBase := stripTrailingVersionDigits(cand)
		for _, ctTok := range ctTokens {
			if len(ctTok) < 3 {
				continue
			}
			ctBase := stripTrailingVersionDigits(ctTok)

			score := 0
			switch {
			case cand == ctTok:
				score = 100
			case candBase == ctBase && len(candBase) >= 3:
				score = 92
			case len(ctBase) >= 4 && strings.Contains(cand, ctBase):
				ratio := float64(len(ctBase)) / float64(len(cand))
				if ratio >= 0.5 {
					score = 82
				}
			case len(candBase) >= 4 && strings.Contains(ctTok, candBase):
				ratio := float64(len(candBase)) / float64(len(ctTok))
				if ratio >= 0.5 {
					score = 80
				}
			}

			if score > 0 {
				if ct.NetworkMode == "host" {
					score += 4
				}
				if ct.State == "running" {
					score += 3
				}
				if score > best {
					best = score
				}
			}
		}
	}
	return best
}

type itemMatchResult struct {
	mode          string // "none" | "docker" | "docker_missing" | "tcp"
	container     dockerContainerInfo
	missingName   string
	matchedBy     string // "manual" | "port" | "name" | "tcp"
	tcpTargetAddr string
}

func matchLocalItem(item models.ItemIcon, containers []dockerContainerInfo, nasHosts map[string]bool) itemMatchResult {
	target := strings.TrimSpace(item.MonitorTarget)
	lowerTarget := strings.ToLower(target)

	if lowerTarget == "none" || lowerTarget == "off" {
		return itemMatchResult{mode: "none"}
	}

	lanHost, lanPort, _ := parseEndpointFromURL(item.LanUrl)
	wanHost, wanPort, _ := parseEndpointFromURL(item.Url)

	pickTCPAddr := func() string {
		if lanHost != "" && lanPort > 0 {
			return net.JoinHostPort(lanHost, strconv.Itoa(lanPort))
		}
		if wanHost != "" && wanPort > 0 {
			return net.JoinHostPort(wanHost, strconv.Itoa(wanPort))
		}
		return ""
	}

	if lowerTarget == "tcp" {
		return itemMatchResult{
			mode:          "tcp",
			matchedBy:     "tcp",
			tcpTargetAddr: pickTCPAddr(),
		}
	}

	// 1. Manual docker container binding
	if target != "" {
		wantName := target
		if strings.HasPrefix(lowerTarget, "docker:") {
			wantName = strings.TrimSpace(target[len("docker:"):])
		}
		wantName = strings.TrimPrefix(wantName, "/")
		for _, ct := range containers {
			if strings.EqualFold(ct.Name, wantName) {
				return itemMatchResult{
					mode:      "docker",
					container: ct,
					matchedBy: "manual",
				}
			}
		}
		return itemMatchResult{
			mode:        "docker_missing",
			missingName: wantName,
			matchedBy:   "manual",
		}
	}

	// Determine effective host/port for auto-matching
	effHost, effPort := lanHost, lanPort
	if effHost == "" {
		effHost, effPort = wanHost, wanPort
	}

	// If item explicitly targets a different private LAN IP (e.g., router 192.168.0.1 or PVE 192.168.0.2),
	// never match it to NAS Docker containers — route directly to TCP probe.
	foreignPrivateLAN := isPrivateIPHost(effHost) && len(nasHosts) > 0 && !nasHosts[effHost]

	if !foreignPrivateLAN && len(containers) > 0 {
		// Find strongest name match (useful for Docker `host` network containers like emby4, qbittorrent)
		bestNameIdx := -1
		bestNameScore := 0
		for i, ct := range containers {
			s := scoreContainerNameMatch(item, ct)
			if s > bestNameScore {
				bestNameScore = s
				bestNameIdx = i
			}
		}

		// 2. Auto match by published Docker port
		if effPort > 0 {
			var portMatches []dockerContainerInfo
			for _, ct := range containers {
				for _, p := range ct.PublicPorts {
					if p == effPort {
						portMatches = append(portMatches, ct)
						break
					}
				}
			}
			if len(portMatches) > 0 {
				bestPortIdx := 0
				bestPortScore := -1
				for i, ct := range portMatches {
					s := scoreContainerNameMatch(item, ct)
					if ct.State == "running" {
						s += 20
					}
					if s > bestPortScore {
						bestPortScore = s
						bestPortIdx = i
					}
				}
				chosen := portMatches[bestPortIdx]
				// If port only matched a reverse-proxy container (zero name similarity, e.g. mediavault:9096)
				// while a host-network container has an exact/base-name match (e.g. emby4 for Emby), prefer the host container.
				if bestNameIdx >= 0 && bestNameScore >= 92 && containers[bestNameIdx].NetworkMode == "host" && scoreContainerNameMatch(item, chosen) == 0 {
					return itemMatchResult{
						mode:      "docker",
						container: containers[bestNameIdx],
						matchedBy: "name",
					}
				}
				return itemMatchResult{
					mode:      "docker",
					container: chosen,
					matchedBy: "port",
				}
			}
		}

		// 3. Auto match by container name (essential for Docker `host` network services like emby4, clouddrive2, lucky)
		if bestNameIdx >= 0 && bestNameScore >= 78 {
			return itemMatchResult{
				mode:      "docker",
				container: containers[bestNameIdx],
				matchedBy: "name",
			}
		}
	}

	// 4. Fallback to lightweight TCP reachability probe (only for private LAN / local hosts in auto mode
	// so public internet URLs placed inside local groups are not needlessly probed every refresh tick)
	autoTCPAddr := ""
	if isLocalProbeHost(lanHost) && lanPort > 0 {
		autoTCPAddr = net.JoinHostPort(lanHost, strconv.Itoa(lanPort))
	} else if isLocalProbeHost(wanHost) && wanPort > 0 {
		autoTCPAddr = net.JoinHostPort(wanHost, strconv.Itoa(wanPort))
	}
	if autoTCPAddr == "" {
		return itemMatchResult{mode: "none"}
	}
	return itemMatchResult{
		mode:          "tcp",
		matchedBy:     "tcp",
		tcpTargetAddr: autoTCPAddr,
	}
}

// GetMetrics returns live Docker container stats & TCP probe latency for the user's `local` group items.
func (a *LocalOps) GetMetrics(c *gin.Context) {
	userInfo, _ := base.GetCurrentUserInfo(c)

	req := localOpsMetricsRequest{}
	if err := c.ShouldBindBodyWith(&req, binding.JSON); err != nil && err.Error() != "EOF" {
		apiReturn.ErrorParamFomat(c, err.Error())
		return
	}

	// Fetch all groups under `local` tier for this user
	var localGroups []models.ItemIconGroup
	if err := global.Db.Where("user_id = ? AND group_type = ?", userInfo.ID, "local").Find(&localGroups).Error; err != nil {
		apiReturn.ErrorDatabase(c, err.Error())
		return
	}

	_, refreshSec, _, nasHostHint := defaultLocalOpsCollector.getConfigValues()
	if len(localGroups) == 0 {
		apiReturn.SuccessData(c, localOpsMetricsResponse{
			Metrics:         map[string]LocalOpsMetric{},
			DockerAvailable: false,
			RefreshSeconds:  refreshSec,
			UpdatedAt:       time.Now().Unix(),
		})
		return
	}

	groupIDs := make([]uint, 0, len(localGroups))
	for _, g := range localGroups {
		groupIDs = append(groupIDs, g.ID)
	}

	query := global.Db.Where("user_id = ? AND item_icon_group_id IN ?", userInfo.ID, groupIDs)
	if len(req.ItemIds) > 0 {
		query = query.Where("id IN ?", req.ItemIds)
	}

	var localItems []models.ItemIcon
	if err := query.Find(&localItems).Error; err != nil {
		apiReturn.ErrorDatabase(c, err.Error())
		return
	}

	ctx, cancel := context.WithTimeout(c.Request.Context(), 5*time.Second)
	defer cancel()

	containers, dockerAvail := defaultLocalOpsCollector.listContainers(ctx, false)
	nasHosts := detectNASHosts(localItems, containers, c.Request.Host, nasHostHint)

	matches := make(map[uint]itemMatchResult, len(localItems))
	dockerNeededMap := make(map[string]dockerContainerInfo)
	tcpAddrs := make([]string, 0)

	for _, it := range localItems {
		m := matchLocalItem(it, containers, nasHosts)
		matches[it.ID] = m
		switch m.mode {
		case "docker":
			dockerNeededMap[m.container.ID] = m.container
		case "tcp":
			if m.tcpTargetAddr != "" {
				tcpAddrs = append(tcpAddrs, m.tcpTargetAddr)
			}
		}
	}

	dockerNeeded := make([]dockerContainerInfo, 0, len(dockerNeededMap))
	for _, ct := range dockerNeededMap {
		dockerNeeded = append(dockerNeeded, ct)
	}

	var (
		dockerStats map[string]LocalOpsMetric
		warmingUp   bool
		tcpStats    map[string]cachedTCPProbe
		wg          sync.WaitGroup
	)

	wg.Add(2)
	go func() {
		defer wg.Done()
		if dockerAvail && len(dockerNeeded) > 0 {
			dockerStats, warmingUp = defaultLocalOpsCollector.fetchContainerStatsBatch(ctx, dockerNeeded)
		}
	}()
	go func() {
		defer wg.Done()
		if len(tcpAddrs) > 0 {
			tcpStats = defaultLocalOpsCollector.probeTCPBatch(ctx, tcpAddrs)
		}
	}()
	wg.Wait()

	metrics := make(map[string]LocalOpsMetric, len(localItems))
	for _, it := range localItems {
		m := matches[it.ID]
		key := strconv.FormatUint(uint64(it.ID), 10)
		switch m.mode {
		case "none":
			continue
		case "docker":
			if stat, ok := dockerStats[m.container.ID]; ok {
				stat.MatchedBy = m.matchedBy
				metrics[key] = stat
			}
		case "docker_missing":
			if dockerAvail {
				metrics[key] = LocalOpsMetric{
					Kind:          "docker",
					ContainerName: m.missingName,
					State:         "missing",
					StatusText:    "未找到容器",
					Online:        false,
					MatchedBy:     "manual",
				}
			}
		case "tcp":
			if m.tcpTargetAddr == "" {
				continue
			}
			if probe, ok := tcpStats[m.tcpTargetAddr]; ok {
				state := "offline"
				statusText := "连接超时"
				latText := ""
				if probe.Online {
					state = "online"
					statusText = "在线"
					latText = fmt.Sprintf("%dms", probe.LatencyMs)
				}
				metrics[key] = LocalOpsMetric{
					Kind:        "tcp",
					State:       state,
					StatusText:  statusText,
					Online:      probe.Online,
					LatencyMs:   probe.LatencyMs,
					LatencyText: latText,
					Target:      m.tcpTargetAddr,
					MatchedBy:   "tcp",
				}
			}
		}
	}

	apiReturn.SuccessData(c, localOpsMetricsResponse{
		Metrics:         metrics,
		DockerAvailable: dockerAvail,
		WarmingUp:       warmingUp,
		RefreshSeconds:  refreshSec,
		UpdatedAt:       time.Now().Unix(),
	})
}

// GetContainers lists available Docker containers on the NAS for EditItem dropdown binding.
func (a *LocalOps) GetContainers(c *gin.Context) {
	ctx, cancel := context.WithTimeout(c.Request.Context(), 3*time.Second)
	defer cancel()

	containers, avail := defaultLocalOpsCollector.listContainers(ctx, true)
	options := make([]DockerContainerOption, 0, len(containers))
	for _, ct := range containers {
		options = append(options, DockerContainerOption{
			Name:        ct.Name,
			State:       ct.State,
			Status:      formatContainerStatusCN(ct.State, ct.Status),
			Image:       ct.Image,
			NetworkMode: ct.NetworkMode,
			Ports:       ct.PublicPorts,
		})
	}

	apiReturn.SuccessData(c, gin.H{
		"dockerAvailable": avail,
		"list":            options,
	})
}
