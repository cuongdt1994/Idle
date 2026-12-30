package main

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestAccountIsolation(t *testing.T) {
	t.Chdir(t.TempDir())
	call := func(method, path, body, player string, session *http.Cookie, status int) *httptest.ResponseRecorder {
		t.Helper()
		r := httptest.NewRequest(method, "/api/"+path, strings.NewReader(body))
		r.Header.Set("Content-Type", "application/json")
		r.Header.Set("X-Player", player)
		if session != nil {
			r.AddCookie(session)
		}
		w := httptest.NewRecorder()
		api(w, r)
		if w.Code != status {
			t.Fatalf("%s %s: got %d, want %d", method, path, w.Code, status)
		}
		return w
	}
	a := `{"username":"alpha","password":"test-alpha"}`
	b := `{"username":"beta","password":"test-beta"}`
	call("GET", "state", "", "", nil, 401)
	call("POST", "register", a, "", nil, 200)
	call("POST", "register", a, "", nil, 409)
	call("POST", "register", b, "", nil, 200)
	call("POST", "login", `{"username":"alpha","password":"wrong"}`, "", nil, 401)
	first := call("POST", "login", a, "", nil, 200).Result().Cookies()[0]
	sessions = map[string]session{}
	if err := restoreSessions(); err != nil {
		t.Fatal(err)
	}
	call("PUT", "state", `{"character":{"name":"Hero"}}`, "alpha", first, 200)
	second := call("POST", "login", b, "", first, 200).Result().Cookies()[0]
	if strings.Contains(call("GET", "state", "", "", second, 200).Body.String(), "Hero") {
		t.Fatal("cross-account read")
	}
	call("PUT", "state", "{}", "alpha", second, 409)
	call("GET", "state", "", "", first, 401)
	call("POST", "logout", "{}", "", second, 200)
	sessions = map[string]session{}
	if err := restoreSessions(); err != nil {
		t.Fatal(err)
	}
	call("GET", "state", "", "", second, 401)
	if !strings.Contains(call("POST", "login", a, "", nil, 200).Body.String(), "Hero") {
		t.Fatal("missing save")
	}
}
