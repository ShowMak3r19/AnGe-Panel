package panel

import (
	"net/url"
	"os"
	"path/filepath"
	"testing"
)

func TestValidateProxyIconURL(t *testing.T) {
	tests := []struct {
		name    string
		rawURL  string
		wantErr bool
	}{
		{
			name:    "valid github raw url",
			rawURL:  "https://raw.githubusercontent.com/ShowMak3r19/circular-glass-icons/af0d3131dc088fdd52bcd0d1a69b4c97de055a61/icons/002-moviepilot.png",
			wantErr: false,
		},
		{
			name:    "reject file scheme",
			rawURL:  "file:///etc/passwd",
			wantErr: true,
		},
		{
			name:    "reject localhost",
			rawURL:  "http://localhost:3005/favicon.ico",
			wantErr: true,
		},
		{
			name:    "reject private LAN ip",
			rawURL:  "http://192.168.0.106:3005/uploads/a.png",
			wantErr: true,
		},
		{
			name:    "reject loopback ip",
			rawURL:  "http://127.0.0.1:8080/a.png",
			wantErr: true,
		},
		{
			name:    "reject CGNAT ip",
			rawURL:  "http://100.64.0.1/a.png",
			wantErr: true,
		},
		{
			name:    "reject dot local",
			rawURL:  "http://nas.local/a.png",
			wantErr: true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			_, err := validateProxyIconURL(tc.rawURL)
			if (err != nil) != tc.wantErr {
				t.Errorf("validateProxyIconURL(%q) err=%v, wantErr=%v", tc.rawURL, err, tc.wantErr)
			}
		})
	}
}

func TestBuildIconCandidateURLs(t *testing.T) {
	raw := "https://raw.githubusercontent.com/ShowMak3r19/circular-glass-icons/af0d3131dc088fdd52bcd0d1a69b4c97de055a61/icons/002-moviepilot.png"
	got := buildIconCandidateURLs(raw)
	if len(got) != 4 {
		t.Fatalf("len(candidates) = %d, want 4: %v", len(got), got)
	}
	wantCDN := "https://cdn.jsdelivr.net/gh/ShowMak3r19/circular-glass-icons@af0d3131dc088fdd52bcd0d1a69b4c97de055a61/icons/002-moviepilot.png"
	if got[1] != wantCDN {
		t.Errorf("candidate[1] = %q, want %q", got[1], wantCDN)
	}
	wantFastly := "https://fastly.jsdelivr.net/gh/ShowMak3r19/circular-glass-icons@af0d3131dc088fdd52bcd0d1a69b4c97de055a61/icons/002-moviepilot.png"
	if got[2] != wantFastly {
		t.Errorf("candidate[2] = %q, want %q", got[2], wantFastly)
	}
}

func TestIsImmutableIconURL(t *testing.T) {
	pinned, _ := url.Parse("https://raw.githubusercontent.com/ShowMak3r19/circular-glass-icons/af0d3131dc088fdd52bcd0d1a69b4c97de055a61/icons/002.png")
	if !isImmutableIconURL(pinned) {
		t.Errorf("expected commit-pinned GitHub URL to be immutable")
	}

	branch, _ := url.Parse("https://raw.githubusercontent.com/ShowMak3r19/circular-glass-icons/main/icons/002.png")
	if isImmutableIconURL(branch) {
		t.Errorf("expected branch GitHub URL not to be immutable")
	}
}

func TestDetectValidImageContentType(t *testing.T) {
	pngMagic := []byte{0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d}
	if ct, ok := detectValidImageContentType("application/octet-stream", pngMagic, "https://example.com/a.png"); !ok || ct != "image/png" {
		t.Errorf("png detect = (%q, %v), want (image/png, true)", ct, ok)
	}

	htmlBody := []byte("<!DOCTYPE html><html><body>404 Not Found</body></html>")
	if ct, ok := detectValidImageContentType("image/png", htmlBody, "https://example.com/a.png"); ok {
		t.Errorf("expected HTML body to be rejected, got %q", ct)
	}

	svgBody := []byte(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"></svg>`)
	if ct, ok := detectValidImageContentType("image/svg+xml", svgBody, "https://example.com/a.svg"); !ok || ct != "image/svg+xml" {
		t.Errorf("svg detect = (%q, %v), want (image/svg+xml, true)", ct, ok)
	}
}

func TestIconDiskCacheRoundTrip(t *testing.T) {
	origDir := iconCacheDir
	tmpDir := t.TempDir()
	iconCacheDir = filepath.Join(tmpDir, "icon-cache")
	defer func() { iconCacheDir = origDir }()

	key := hashProxyIconKey("https://example.com/test.png")
	payload := []byte{0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a}
	if err := writeIconDiskCache(key, "https://example.com/test.png", "image/png", payload); err != nil {
		t.Fatalf("writeIconDiskCache failed: %v", err)
	}

	got, meta, ok := readIconDiskCache(key)
	if !ok {
		t.Fatalf("expected cache hit")
	}
	if string(got) != string(payload) || meta.ContentType != "image/png" {
		t.Fatalf("unexpected cache read: len=%d ct=%q", len(got), meta.ContentType)
	}

	if _, err := os.Stat(filepath.Join(iconCacheDir, key+".bin")); err != nil {
		t.Fatalf("expected cached bin file to exist: %v", err)
	}
}
