package profile

import (
	"encoding/json"
	"errors"
	"slices"
)

type School struct {
	Name    string `json:"name"`
	Element string `json:"element"`
}

var schools = map[string]School{
	"thieu-lam": {"Thiếu Lâm", "Kim"}, "thien-vuong": {"Thiên Vương", "Kim"},
	"duong-mon": {"Đường Môn", "Mộc"}, "ngu-doc": {"Ngũ Độc", "Mộc"},
	"nga-my": {"Nga My", "Thủy"}, "doan-thi": {"Đoàn Thị", "Thủy"},
	"cai-bang": {"Cái Bang", "Hỏa"}, "thien-nhan": {"Thiên Nhẫn", "Hỏa"},
	"vo-dang": {"Võ Đang", "Thổ"}, "con-luan": {"Côn Lôn", "Thổ"},
}

func Allowed(id, gender string) bool {
	_, ok := schools[id]
	return ok && (gender == "nam" || gender == "nu" && id != "thieu-lam")
}

type Summary struct {
	School    School `json:"school"`
	Gender    string `json:"gender"`
	Portrait  string `json:"portrait"`
	Level     int    `json:"level"`
	XP        int    `json:"xp"`
	NextXP    int    `json:"nextXp"`
	Power     int    `json:"power"`
	Silver    int    `json:"silver"`
	Materials int    `json:"materials"`
	Worn      int    `json:"worn"`
	Slots     int    `json:"slots"`
}

func Portrait(gender,avatar string) string {
 if avatar=="" {
 if gender=="nam"{avatar="male_1"}else{avatar="female_2"}
 }
 if gender=="nam"&&(avatar=="male_1"||avatar=="male_2")||gender=="nu"&&(avatar=="female_1"||avatar=="female_2"){
 return "assets/avatar/avatar_"+avatar+".webp"
 }
 return ""
}

func Build(data map[string]any) (Summary, error) {
	var player struct {
		Character struct {
			FactionID, Gender, Avatar                   string
			Level, XP, Power, Silver, Materials int
		}
		Equipment map[string]any
	}
	raw, err := json.Marshal(data)
	if err != nil {
		return Summary{}, err
	}
	if err = json.Unmarshal(raw, &player); err != nil {
		return Summary{}, err
	}
	c := player.Character
	if !Allowed(c.FactionID, c.Gender) || c.Level < 1 || c.Level > 120 {
		return Summary{}, errors.New("invalid character")
	}
	out := Summary{School: schools[c.FactionID], Level: c.Level, XP: c.XP, Power: c.Power, Silver: c.Silver, Materials: c.Materials, Gender: "Nam", Portrait: Portrait(c.Gender,c.Avatar)}
	if c.Gender == "nu" {
		out.Gender = "Nữ"
		
	}
	if out.Portrait==""{return Summary{},errors.New("invalid portrait")}
 if c.Level < 120 {
		out.NextXP = c.Level * c.Level * 100
	}
	slots := []string{"weapon", "helmet", "armor", "belt", "gloves", "boots", "ring", "amulet"}
	out.Slots = len(slots)
	for key, item := range player.Equipment {
		if item != nil && slices.Contains(slots, key) {
			out.Worn++
		}
	}
	return out, nil
}
