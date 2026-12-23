package middleware

import (
	"net"
	"net/http"
	"strings"
	"sun-panel/api/api_v1/common/base"
	"sun-panel/global"
	"sun-panel/models"

	"github.com/gin-gonic/gin"
)

var reverseProxyHeaders = []string{
	"X-Forwarded-For",
	"X-Real-IP",
	"X-Forwarded-Host",
	"X-Forwarded-Proto",
	"X-Forwarded-Server",
	"Forwarded",
	"CF-Connecting-IP",
	"CF-RAY",
	"True-Client-IP",
	"Via",
}

func isLANAutoLoginEnabled() bool {
	if global.Config == nil {
		return true
	}
	v := strings.TrimSpace(strings.ToLower(global.Config.GetValueStringOrDefault("base", "lan_auto_login")))
	if v == "" {
		return true
	}
	return v != "false" && v != "0" && v != "no" && v != "off"
}

func isPrivateOrLoopbackIP(ip net.IP) bool {
	if ip == nil {
		return false
	}
	return ip.IsLoopback() || ip.IsPrivate() || ip.IsLinkLocalUnicast()
}

func extractRemoteIP(remoteAddr string) net.IP {
	addr := strings.TrimSpace(remoteAddr)
	if addr == "" {
		return nil
	}
	if host, _, err := net.SplitHostPort(addr); err == nil {
		addr = host
	}
	// Strip IPv6 zone identifier if present (e.g. fe80::1%en0)
	if idx := strings.IndexByte(addr, '%'); idx != -1 {
		addr = addr[:idx]
	}
	addr = strings.Trim(addr, "[]")
	return net.ParseIP(addr)
}

func extractRequestHostName(rawHost string) string {
	h := strings.TrimSpace(rawHost)
	if h == "" {
		return ""
	}
	if host, _, err := net.SplitHostPort(h); err == nil {
		h = host
	} else if strings.HasPrefix(h, "[") && strings.HasSuffix(h, "]") {
		h = strings.Trim(h, "[]")
	}
	return strings.ToLower(strings.TrimSuffix(h, "."))
}

func hasReverseProxyHeaders(h http.Header) bool {
	for _, key := range reverseProxyHeaders {
		if strings.TrimSpace(h.Get(key)) != "" {
			return true
		}
	}
	return false
}

func isDirectLANHost(rawHost string) bool {
	host := extractRequestHostName(rawHost)
	if host == "" {
		return false
	}
	if host == "localhost" || strings.HasSuffix(host, ".local") {
		return true
	}
	if ip := net.ParseIP(host); ip != nil {
		return isPrivateOrLoopbackIP(ip)
	}
	return false
}

// isDirectLANRequest returns true only when ALL 3 guards hold:
// 1. No reverse-proxy forwarding headers are present;
// 2. HTTP Host is a direct LAN IP, localhost, or .local host (never a public domain);
// 3. TCP RemoteAddr is a private, loopback, or link-local IP.
func isDirectLANRequest(req *http.Request) bool {
	if req == nil {
		return false
	}
	if hasReverseProxyHeaders(req.Header) {
		return false
	}
	if !isDirectLANHost(req.Host) {
		return false
	}
	remoteIP := extractRemoteIP(req.RemoteAddr)
	return isPrivateOrLoopbackIP(remoteIP)
}

func resolveLANAutoLoginUser() (models.User, bool) {
	if global.Db == nil {
		return models.User{}, false
	}
	var user models.User
	if err := global.Db.Where("role = ? AND status = ?", 1, 1).Order("id ASC").First(&user).Error; err == nil && user.ID != 0 {
		return user, true
	}
	if err := global.Db.Where("status = ?", 1).Order("id ASC").First(&user).Error; err == nil && user.ID != 0 {
		return user, true
	}
	return models.User{}, false
}

func tryLANAutoLogin(c *gin.Context) bool {
	if c == nil || !isLANAutoLoginEnabled() {
		return false
	}
	if !isDirectLANRequest(c.Request) {
		return false
	}
	user, ok := resolveLANAutoLoginUser()
	if !ok {
		return false
	}
	c.Set("userInfo", user)
	c.Set(base.GIN_GET_VISIT_MODE, base.VISIT_MODE_LOGIN)
	return true
}
