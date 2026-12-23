package middleware

import (
	"net/http"
	"testing"
)

func TestIsDirectLANRequest(t *testing.T) {
	tests := []struct {
		name       string
		remoteAddr string
		host       string
		headers    map[string]string
		want       bool
	}{
		{
			name:       "direct LAN IPv4 access",
			remoteAddr: "192.168.0.50:54321",
			host:       "192.168.0.106:3202",
			want:       true,
		},
		{
			name:       "docker bridge direct LAN IPv4 access",
			remoteAddr: "172.17.0.1:41234",
			host:       "192.168.0.106:3202",
			want:       true,
		},
		{
			name:       "localhost direct access",
			remoteAddr: "127.0.0.1:51234",
			host:       "localhost:3005",
			want:       true,
		},
		{
			name:       "mDNS .local direct access",
			remoteAddr: "192.168.0.88:44444",
			host:       "nas.local:3202",
			want:       true,
		},
		{
			name:       "IPv6 loopback direct access",
			remoteAddr: "[::1]:54321",
			host:       "[::1]:3202",
			want:       true,
		},
		{
			name:       "reverse proxy on LAN with domain host",
			remoteAddr: "172.17.0.1:41234",
			host:       "nav.example.com",
			want:       false,
		},
		{
			name:       "reverse proxy with X-Forwarded-For even with LAN host",
			remoteAddr: "172.17.0.1:41234",
			host:       "192.168.0.106:3202",
			headers:    map[string]string{"X-Forwarded-For": "203.0.113.5"},
			want:       false,
		},
		{
			name:       "reverse proxy with X-Real-IP",
			remoteAddr: "192.168.0.2:41234",
			host:       "192.168.0.106:3202",
			headers:    map[string]string{"X-Real-IP": "192.168.0.80"},
			want:       false,
		},
		{
			name:       "Cloudflare tunnel header",
			remoteAddr: "172.17.0.1:41234",
			host:       "192.168.0.106:3202",
			headers:    map[string]string{"CF-Connecting-IP": "198.51.100.2"},
			want:       false,
		},
		{
			name:       "public IP direct connection with spoofed LAN host",
			remoteAddr: "203.0.113.10:54321",
			host:       "192.168.0.106:3202",
			want:       false,
		},
		{
			name:       "LAN IP connecting to public IP host",
			remoteAddr: "192.168.0.50:54321",
			host:       "8.8.8.8:3202",
			want:       false,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			req, err := http.NewRequest(http.MethodGet, "http://"+tc.host+"/", nil)
			if err != nil {
				t.Fatalf("new request: %v", err)
			}
			req.Host = tc.host
			req.RemoteAddr = tc.remoteAddr
			for k, v := range tc.headers {
				req.Header.Set(k, v)
			}
			got := isDirectLANRequest(req)
			if got != tc.want {
				t.Errorf("isDirectLANRequest() = %v, want %v", got, tc.want)
			}
		})
	}
}
