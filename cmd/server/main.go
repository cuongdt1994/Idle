package main

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"cuu-chau-vo-lo/internal/profile"
	"encoding/hex"
	"encoding/json"
	"log"
	"maps"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"sync"
	"time"
)

type Health struct {
	Status string `json:"status"`
}
type User struct {
	Username     string `json:"username"`
	PasswordHash string `json:"passwordHash"`
}
type Credentials struct {
	Username string `json:"username"`
	Password string `json:"password"`
}

func writeJSON(w http.ResponseWriter, v any) {
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(v)
}

type session struct {
	Username string
	Expires  time.Time
}

var sessions = map[string]session{}
var users = map[string]User{}
var lock sync.Mutex
var valid = regexp.MustCompile("^[a-zA-Z0-9_]{3,32}$")

func persist(path string, value any) error {
	data, err := json.Marshal(value)
	if err != nil {
		return err
	}
	file, err := os.CreateTemp(".", "save-*")
	if err != nil {
		return err
	}
	defer os.Remove(file.Name())
	_, err = file.Write(data)
	if closeErr := file.Close(); err == nil {
		err = closeErr
	}
	if err != nil {
		return err
	}
	return os.Rename(file.Name(), path)
}

func passwordHash(password, salt string) string {
	key, err := pbkdf2.Key(sha256.New, password, []byte(salt), 600000, 32)
	if err != nil {
		panic(err)
	}
	return salt + ":" + hex.EncodeToString(key)
}

func api(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	r.Body = http.MaxBytesReader(w, r.Body, 2<<20)
	path := r.URL.Path
	if path == "/api/health" {
		writeJSON(w, Health{"ok"})
		return
	}
	if r.Method != "GET" && r.Header.Get("Content-Type") != "application/json" {
		w.WriteHeader(415)
		return
	}
	lock.Lock()
	defer lock.Unlock()
	now := time.Now()
	for key, value := range sessions {
		if now.After(value.Expires) {
			delete(sessions, key)
		}
	}
	cookie, _ := r.Cookie("session")
	token := ""
	if cookie != nil {
		digest := sha256.Sum256([]byte(cookie.Value))
		token = hex.EncodeToString(digest[:])
	}
	current := sessions[token]
	if r.Method == "POST" && path == "/api/logout" {
		if !updateSession(token, "", session{}) {
			w.WriteHeader(500)
			return
		}
		http.SetCookie(w, &http.Cookie{Name: "session", Path: "/", MaxAge: -1, HttpOnly: true})
		writeJSON(w, nil)
		return
	}
	if r.Method == "POST" && (path == "/api/login" || path == "/api/register") {
		var input Credentials
		if json.NewDecoder(r.Body).Decode(&input) != nil || !valid.MatchString(input.Username) || len(input.Password) < 4 || len(input.Password) > 128 {
			w.WriteHeader(400)
			return
		}
		name := input.Username
		user, exists := users[name]
		if path == "/api/register" {
			if exists {
				w.WriteHeader(409)
				return
			}
			users[name] = User{name, passwordHash(input.Password, rand.Text())}
			if persist("users.json", users) != nil {
				delete(users, name)
				w.WriteHeader(500)
				return
			}
			writeJSON(w, map[string]string{"username": name})
			return
		}
		salt, _, modern := strings.Cut(user.PasswordHash, ":")
		hash := passwordHash(input.Password, salt)
		if exists && !modern {
			legacy := sha256.Sum256([]byte(input.Password))
			hash = hex.EncodeToString(legacy[:])
		}
		if !exists || subtle.ConstantTimeCompare([]byte(hash), []byte(user.PasswordHash)) != 1 {
			w.WriteHeader(401)
			return
		}
		if !modern {
			users[name] = User{name, passwordHash(input.Password, rand.Text())}
			if persist("users.json", users) != nil {
				users[name] = user
				w.WriteHeader(500)
				return
			}
		}
		secret := rand.Text()
		digest := sha256.Sum256([]byte(secret))
		current = session{name, now.Add(24 * time.Hour)}
		if !updateSession(token, hex.EncodeToString(digest[:]), current) {
			w.WriteHeader(500)
			return
		}
		http.SetCookie(w, &http.Cookie{Name: "session", Value: secret, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode, Secure: r.TLS != nil, MaxAge: 86400})
		path = "/api/state"
	}
	if current.Username == "" {
		w.WriteHeader(401)
		return
	}
	if path != "/api/state" && path != "/api/characters" {
		w.WriteHeader(404)
		return
	}
	file := "player-" + hex.EncodeToString([]byte(current.Username)) + ".json"
	data := map[string]any{}
	raw, err := os.ReadFile(file)
	if !os.IsNotExist(err) && (err != nil || json.Unmarshal(raw, &data) != nil || data == nil) {
		w.WriteHeader(500)
		return
	}
	if path == "/api/characters" || r.Method == "PUT" {
		if r.Header.Get("X-Player") != current.Username {
			w.WriteHeader(409)
			return
		}
		if path == "/api/characters" {
			if r.Method != "POST" {
				w.WriteHeader(405)
				return
			}
			if data["character"] != nil {
				w.WriteHeader(409)
				return
			}
			var input creation
			if json.NewDecoder(r.Body).Decode(&input) != nil || !input.valid() {
				w.WriteHeader(400)
				return
			}
			data["character"] = map[string]any{"name": input.Name, "gender": input.Gender, "avatar":input.Avatar, "factionId": input.FactionID, "level": 1, "xp": 0, "silver": 500, "materials": 0, "power": 12}
			data["selectedZone"] = "village-tuyet-son"
		} else {
			previous, _ := data["character"].(map[string]any)
			data = map[string]any{}
			if json.NewDecoder(r.Body).Decode(&data) != nil || data == nil {
				w.WriteHeader(400)
				return
			}
			character, _ := data["character"].(map[string]any)
			if previous == nil || character == nil {
				w.WriteHeader(409)
				return
			}
			for _, field := range []string{"name", "gender", "avatar", "factionId", "villageId"} {
				if value, ok := previous[field]; ok {
					character[field] = value
				} else {
					delete(character, field)
				}
			}
			delete(data, "user")
			delete(data, "profile")
		}
		if _, err := profile.Build(data); err != nil {
			w.WriteHeader(400)
			return
		}
		if persist(file, data) != nil {
			w.WriteHeader(500)
			return
		}
	}
	if data["character"] != nil {
		summary, err := profile.Build(data)
		if err != nil {
			w.WriteHeader(500)
			return
		}
		data["profile"] = summary
	}
	data["user"] = map[string]string{"username": current.Username}
	writeJSON(w, data)
}

type creation struct {
	Name, Gender, FactionID, Avatar string
}

var characterName = regexp.MustCompile(`^[\p{L}\p{N} _-]{2,18}$`)

func (c creation) valid() bool {
	return c.Name == strings.TrimSpace(c.Name) && characterName.MatchString(c.Name) && profile.Allowed(c.FactionID, c.Gender) && profile.Portrait(c.Gender,c.Avatar)!=""
}

func updateSession(old, key string, value session) bool {
	next := maps.Clone(sessions)
	delete(next, old)
	if key != "" {
		next[key] = value
	}
	if persist("sessions.json", next) != nil {
		return false
	}
	sessions = next
	return true
}

func restoreSessions() error {
	raw, err := os.ReadFile("sessions.json")
	if os.IsNotExist(err) {
		return nil
	}
	if err != nil {
		return err
	}
	return json.Unmarshal(raw, &sessions)
}

func main() {
	if err := restoreSessions(); err != nil {
		log.Fatal(err)
	}
	raw, err := os.ReadFile("users.json")
	if !os.IsNotExist(err) && (err != nil || json.Unmarshal(raw, &users) != nil || users == nil) {
		log.Fatal("users.json")
	}
	mux := http.NewServeMux()
	mux.HandleFunc("/api/", api)
	mux.Handle("/", http.FileServer(http.Dir(filepath.Clean("web"))))
	log.Fatal(http.ListenAndServe(":8080", mux))
}
