package panel

import (
	"context"
	"encoding/json"
	"net"
	"net/http"
	"net/http/httptest"
	"sync/atomic"
	"testing"
	"time"

	"sun-panel/models"
)

func TestCompactFormattersAndMemoryCalc(t *testing.T) {
	if got := formatCompactCPU(0.14); got != "0.1%" {
		t.Fatalf("expected 0.1%%, got %s", got)
	}
	if got := formatCompactCPU(38.44); got != "38.4%" {
		t.Fatalf("expected 38.4%%, got %s", got)
	}
	if got := formatCompactCPU(142.6); got != "143%" {
		t.Fatalf("expected 143%%, got %s", got)
	}

	if got := formatCompactBytes(42 * 1024 * 1024); got != "42M" {
		t.Fatalf("expected 42M, got %s", got)
	}
	if got := formatCompactBytes(1864 * 1024 * 1024); got != "1.8G" {
		t.Fatalf("expected 1.8G, got %s", got)
	}

	// cgroup v2 inactive_file subtraction matches `docker stats`
	usedV2 := calcDockerMemoryUsed(500*1024*1024, map[string]uint64{
		"inactive_file": 180 * 1024 * 1024,
		"cache":         100 * 1024 * 1024,
	})
	if usedV2 != 320*1024*1024 {
		t.Fatalf("expected 320MB for cgroup v2, got %d", usedV2)
	}

	// cgroup v1 cache fallback
	usedV1 := calcDockerMemoryUsed(500*1024*1024, map[string]uint64{
		"cache": 200 * 1024 * 1024,
	})
	if usedV1 != 300*1024*1024 {
		t.Fatalf("expected 300MB for cgroup v1, got %d", usedV1)
	}
}

func TestMatchLocalItemAutoAndManual(t *testing.T) {
	containers := []dockerContainerInfo{
		{ID: "c1", Name: "mpv2", State: "running", NetworkMode: "moviepilot-net", PublicPorts: []int{13000}},
		{ID: "c2", Name: "emby4", State: "running", NetworkMode: "host", PublicPorts: nil},
		{ID: "c3", Name: "lucky", State: "exited", NetworkMode: "host", PublicPorts: nil},
		{ID: "c4", Name: "nginx-nas", State: "running", NetworkMode: "bridge", PublicPorts: []int{80}},
		{ID: "c5", Name: "trawl", State: "running", NetworkMode: "bridge", PublicPorts: []int{8193}},
		{ID: "c6", Name: "mediavault", State: "running", NetworkMode: "moviepilot-net", PublicPorts: []int{7811, 9096}},
		{ID: "c7", Name: "qbittorrent", State: "running", NetworkMode: "host", PublicPorts: nil},
	}

	items := []models.ItemIcon{
		{Title: "MoviePilot", LanUrl: "http://192.168.0.106:13000", Url: "https://mp.example.com"},
		{Title: "TRAWL", LanUrl: "http://192.168.0.106:8193"},
		{Title: "Emby", LanUrl: "http://192.168.0.106:9096"},
		{Title: "Lucky", LanUrl: "http://192.168.0.106:16601"},
		{Title: "iKuai 路由", LanUrl: "http://192.168.0.1:80"},
		{Title: "qb", LanUrl: "http://192.168.0.106:8585", Url: "https://qb.showmaker.tech"},
	}

	nasHosts := detectNASHosts(items, containers, "192.168.0.106:3005", "")
	if !nasHosts["192.168.0.106"] {
		t.Fatalf("expected 192.168.0.106 in nasHosts: %v", nasHosts)
	}

	// 1. Port match
	m1 := matchLocalItem(items[0], containers, nasHosts)
	if m1.mode != "docker" || m1.container.Name != "mpv2" || m1.matchedBy != "port" {
		t.Fatalf("expected mpv2 port match, got %+v", m1)
	}

	// 2. Host network name match (emby -> emby4)
	m2 := matchLocalItem(items[2], containers, nasHosts)
	if m2.mode != "docker" || m2.container.Name != "emby4" || m2.matchedBy != "name" {
		t.Fatalf("expected emby4 name match, got %+v", m2)
	}

	// 3. Stopped host container match
	m3 := matchLocalItem(items[3], containers, nasHosts)
	if m3.mode != "docker" || m3.container.Name != "lucky" {
		t.Fatalf("expected lucky match, got %+v", m3)
	}

	// 4. Foreign LAN IP (iKuai 192.168.0.1:80) must NOT match NAS nginx-nas:80
	m4 := matchLocalItem(items[4], containers, nasHosts)
	if m4.mode != "tcp" || m4.tcpTargetAddr != "192.168.0.1:80" {
		t.Fatalf("expected foreign LAN device to use tcp probe, got %+v", m4)
	}

	// 5. Explicit manual overrides
	mManual := matchLocalItem(models.ItemIcon{Title: "Custom", MonitorTarget: "docker:emby4"}, containers, nasHosts)
	if mManual.mode != "docker" || mManual.container.Name != "emby4" || mManual.matchedBy != "manual" {
		t.Fatalf("expected manual docker:emby4 match, got %+v", mManual)
	}

	mNone := matchLocalItem(models.ItemIcon{Title: "Hidden", LanUrl: "http://192.168.0.106:13000", MonitorTarget: "none"}, containers, nasHosts)
	if mNone.mode != "none" {
		t.Fatalf("expected none mode, got %+v", mNone)
	}

	mForceTCP := matchLocalItem(models.ItemIcon{Title: "MoviePilot", LanUrl: "http://192.168.0.106:13000", MonitorTarget: "tcp"}, containers, nasHosts)
	if mForceTCP.mode != "tcp" || mForceTCP.tcpTargetAddr != "192.168.0.106:13000" {
		t.Fatalf("expected forced tcp mode, got %+v", mForceTCP)
	}

	// 6. Public internet site in local group should NOT auto-probe TCP
	mPublic := matchLocalItem(models.ItemIcon{Title: "M-Team", Url: "https://kp.m-team.cc/index", LanUrl: "https://kp.m-team.cc/index"}, containers, nasHosts)
	if mPublic.mode != "none" {
		t.Fatalf("expected public internet site to skip auto TCP probe, got %+v", mPublic)
	}

	// 7. Short alias `qb` matches host-mode `qbittorrent`
	mQB := matchLocalItem(items[5], containers, nasHosts)
	if mQB.mode != "docker" || mQB.container.Name != "qbittorrent" {
		t.Fatalf("expected qb to match qbittorrent, got %+v", mQB)
	}
}

func TestDockerStatsCollectorAndTCPProbe(t *testing.T) {
	var statCalls int32

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		switch r.URL.Path {
		case "/containers/json":
			_ = json.NewEncoder(w).Encode([]map[string]any{
				{
					"Id":     "emby-id-1",
					"Names":  []string{"/emby4"},
					"Image":  "emby/embyserver:latest",
					"State":  "running",
					"Status": "Up 14 days",
					"HostConfig": map[string]any{
						"NetworkMode": "host",
					},
				},
				{
					"Id":     "lucky-id-2",
					"Names":  []string{"/lucky"},
					"Image":  "gdy666/lucky:latest",
					"State":  "exited",
					"Status": "Exited (0) 5 days ago",
					"HostConfig": map[string]any{
						"NetworkMode": "host",
					},
				},
			})
		case "/containers/emby-id-1/stats":
			n := atomic.AddInt32(&statCalls, 1)
			totalUsage := uint64(1_000_000_000)
			sysUsage := uint64(10_000_000_000)
			rxBytes := uint64(100_000)
			if n >= 2 {
				// +200M cpu over +1B system across 4 CPUs => 80.0%
				totalUsage += 200_000_000
				sysUsage += 1_000_000_000
				rxBytes += 2 * 1024 * 1024
			}
			_ = json.NewEncoder(w).Encode(map[string]any{
				"cpu_stats": map[string]any{
					"cpu_usage":        map[string]any{"total_usage": totalUsage},
					"system_cpu_usage": sysUsage,
					"online_cpus":      4,
				},
				"memory_stats": map[string]any{
					"usage": 600 * 1024 * 1024,
					"limit": 2 * 1024 * 1024 * 1024,
					"stats": map[string]any{"inactive_file": 100 * 1024 * 1024},
				},
				"networks": map[string]any{
					"eth0": map[string]any{"rx_bytes": rxBytes, "tx_bytes": 1024},
				},
			})
		default:
			http.NotFound(w, r)
		}
	}))
	defer srv.Close()

	col := newLocalOpsCollector()
	col.dockerHostOverride = srv.URL

	cts, avail := col.listContainers(context.Background(), true)
	if !avail || len(cts) != 2 {
		t.Fatalf("expected 2 containers available, got avail=%v len=%d", avail, len(cts))
	}

	// First batch: cold start returns memory + stopped status right away
	m1, warming := col.fetchContainerStatsBatch(context.Background(), cts)
	if !warming {
		t.Fatalf("expected warmingUp=true on cold start")
	}
	if m1["emby-id-1"].MemText != "500M" {
		t.Fatalf("expected 500M memory, got %+v", m1["emby-id-1"])
	}
	if m1["lucky-id-2"].Online || m1["lucky-id-2"].State != "stopped" {
		t.Fatalf("expected lucky stopped, got %+v", m1["lucky-id-2"])
	}

	// Expire cache & sample again to verify CPU delta
	col.mu.Lock()
	delete(col.statsCache, "emby-id-1")
	col.prevSamples["emby-id-1"] = dockerRawSample{
		TotalUsage:  1_000_000_000,
		SystemUsage: 10_000_000_000,
		OnlineCPUs:  4,
		RxBytes:     100_000,
		TxBytes:     1024,
		SampledAt:   time.Now().Add(-2 * time.Second),
	}
	col.mu.Unlock()

	m2, _ := col.fetchContainerStatsBatch(context.Background(), []dockerContainerInfo{cts[0]})
	if m2["emby-id-1"].CpuText != "80.0%" || m2["emby-id-1"].CpuLevel != "hot" {
		t.Fatalf("expected 80.0%% hot CPU, got %+v", m2["emby-id-1"])
	}

	// TCP probe test against local listener
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("listen failed: %v", err)
	}
	defer ln.Close()
	go func() {
		for {
			conn, err := ln.Accept()
			if err != nil {
				return
			}
			_ = conn.Close()
		}
	}()

	probes := col.probeTCPBatch(context.Background(), []string{ln.Addr().String()})
	if !probes[ln.Addr().String()].Online || probes[ln.Addr().String()].LatencyMs < 1 {
		t.Fatalf("expected online tcp probe, got %+v", probes[ln.Addr().String()])
	}
}
