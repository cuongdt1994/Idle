package profile

import "testing"

func TestSummary(t *testing.T) {
	data := map[string]any{
		"character": map[string]any{"factionId": "thien-nhan", "gender": "nu", "level": 10, "xp": 8100},
		"equipment": map[string]any{"weapon": map[string]any{}, "ring": nil, "unknown": true},
	}
	got, err := Build(data)
	if err != nil || got.School.Element != "Hỏa" || got.NextXP != 10000 || got.Worn != 1 || got.Slots != 8 || got.Gender != "Nữ" {
		t.Fatalf("summary: %+v, %v", got, err)
	}
	data["character"].(map[string]any)["level"] = 120
	got, err = Build(data)
	if err != nil || got.NextXP != 0 {
		t.Fatal("maximum level")
	}
}
