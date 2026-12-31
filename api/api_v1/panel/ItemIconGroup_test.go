package panel

import "testing"

func TestNormalizeGroupType(t *testing.T) {
	cases := []struct {
		in   string
		want string
	}{
		{"local", "local"},
		{" LOCAL ", "local"},
		{"website", "website"},
		{"webpage", "webpage"},
		{" WebPage ", "webpage"},
		{"", "website"},
		{"unknown", "website"},
	}
	for _, tc := range cases {
		if got := normalizeGroupType(tc.in); got != tc.want {
			t.Fatalf("normalizeGroupType(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}
