# Hệ Thống Thuộc Tính Nhân Vật Chi Tiết (Đồng Bộ 10 Môn Phái • Cấp 0 – 200)

Tài liệu này định nghĩa đầy đủ kiến trúc thuộc tính nhân vật cho game **Võ Lâm / Kiếm Hiệp** có hệ thống **Ngũ Hành tương sinh - tương khắc**, **kỹ năng cấp 1–20**, **Trùng Sinh / Kinh Mạch**, và lộ trình thăng tiến **cấp 0 đến cấp 200**.

## 1. Phân Tầng Thuộc Tính

1. **Chỉ số nền tảng (Base / Primary Stats):** Do cấp độ ($L \in [0, 200]$), điểm tiềm năng cộng tự do, bậc Trùng Sinh và Kinh Mạch quyết định.
2. **Chỉ số chiến đấu phái sinh (Derived Combat Stats):** Tính từ chỉ số nền tảng + trang bị + mật tịch/ấn/phi phong + buff/nội tại môn phái.
3. **Chỉ số Ngũ Hành & Kỵ hệ (Elemental Layer):** Điều khiển tương tác Kim - Mộc - Thủy - Hỏa - Thổ.
4. **Chỉ số khống chế & trạng thái (CC & Status Layer):** Kiểm soát nhịp giao tranh lôi đài, Tống Kim, bang chiến.
5. **Chỉ số tài nguyên & ngữ cảnh (Resource & Mode Layer):** Nội lực, nộ khí, hệ số PvP/PvE theo thể thức, công lực/tài phú.

## 2. Lộ Trình Cấp Độ, Trùng Sinh & Kinh Mạch (Lv.0 – Lv.200)

- **Điểm tiềm năng nhận được:** $P_{\text{stat}}(L) = 3 \cdot L + B_{\text{reborn}}(L)$ (trong đó $B_{\text{reborn}}$ là điểm thưởng từ Trùng Sinh & đả thông Kinh Mạch).
- **Kỹ năng:** Mở khóa theo mốc cấp; cấp kỹ năng tối đa Lv.20 đạt tại Lv.120. Từ Lv.121–200 mở rộng **Kinh Mạch / Mật Tịch / Trùng Sinh** (tăng trần Ngũ Hành, xuyên kháng, độ bền trang bị — không phá vỡ nhịp hồi chiêu).

| Giai Đoạn | Khoảng Cấp | Mốc Võ Lâm Gợi Ý | Đặc Điểm Gameplay |
| :--- | :--- | :--- | :--- |
| **Nhập Môn** | Lv.0 – 19 | Đệ Tử Ký Danh | Làm quen đòn đánh, bộ kỹ năng Lv.1–5, kỵ hệ nhẹ |
| **Hành Tẩu** | Lv.20 – 59 | Giang Hồ Hào Kiệt | Phân hóa build Sức Mạnh / Thân Pháp / Nội Lực / Thể Chất / Căn Cốt |
| **Danh Môn** | Lv.60 – 89 | Nội Môn Cao Thủ | Giao tranh tổ đội/Tống Kim, kỵ hệ rõ rệt, cần xuyên giáp/kháng |
| **Tông Sư** | Lv.90 – 119 | Nhất Đại Tông Sư | Kỹ năng trấn phái mạnh, kiểm soát khống chế & giảm hồi chiêu |
| **Siêu Phàm** | Lv.120 – 159 | Trùng Sinh 1 • Thông Kinh Mạch | Kỹ năng chạm Lv.20, mở rộng mật tịch & kháng Ngũ Hành |
| **Chí Tôn** | Lv.160 – 200 | Trùng Sinh 2+ • Võ Lâm Chí Tôn | Trần chỉ số mềm, tối ưu kháng/xuyên Ngũ Hành & chống 1-shot |

## 3. Chi Tiết 5 Chỉ Số Nền Tảng

| Ký Hiệu | Tên Gọi | Vai Trò Cốt Lõi | Tác Động Phái Sinh Chính |
| :--- | :--- | :--- | :--- |
| **STR** | Sức mạnh (Lực tay) | Sát thương ngoại công, sức chống chịu vật lý | Tăng Công ngoại, Thủ ngoại, một phần Phản đòn |
| **AGI** | Thân pháp | Nhịp đánh, né tránh, trúng đích | Tăng Chính xác, Né tránh, Tốc độ đánh, nhẹ Bạo kích |
| **INT** | Nội lực (Trí tuệ) | Sát thương nội công, bể tài nguyên, hồi phục | Tăng Công nội, MP tối đa, Hồi MP, Hiệu quả hồi máu/khiên |
| **VIT** | Thể chất | Sinh lực và độ bền giao tranh | Tăng HP tối đa, Hồi HP nền, Kháng đẩy lùi nhẹ |
| **SPI** | Căn cốt / Định lực | Bạo kích, kháng trạng thái, độ ổn định Ngũ Hành | Tăng Tỷ lệ/ST Bạo kích, Kháng khống chế, Xuyên kháng nền |

## 4. Công Thức Quy Đổi Chỉ Số Phái Sinh (Đề Xuất)

- **Sinh lực tối đa:**
  $$\text{HP}_{\max} = \text{HP}_{\text{base}}(L) + \text{VIT} \cdot k_{\text{hp}}(L) + \text{STR} \cdot 1.5 + \text{HP}_{\text{equip}}$$
- **Nội lực tối đa:**
  $$\text{MP}_{\max} = \text{MP}_{\text{base}}(L) + \text{INT} \cdot k_{\text{mp}}(L) + \text{SPI} \cdot 1.2 + \text{MP}_{\text{equip}}$$
- **Công ngoại / Công nội:**
  $$\text{ATK}_{\text{phy}} = \text{ATK}_{\text{base,phy}}(L) + \text{STR} \cdot 2.0 + \text{AGI} \cdot 0.4 + \text{ATK}_{\text{equip,phy}}$$
  $$\text{ATK}_{\text{mag}} = \text{ATK}_{\text{base,mag}}(L) + \text{INT} \cdot 2.1 + \text{SPI} \cdot 0.4 + \text{ATK}_{\text{equip,mag}}$$
- **Thủ ngoại / Thủ nội:**
  $$\text{DEF}_{\text{phy}} = \text{DEF}_{\text{base,phy}}(L) + \text{STR} \cdot 0.8 + \text{VIT} \cdot 0.9 + \text{DEF}_{\text{equip,phy}}$$
  $$\text{DEF}_{\text{mag}} = \text{DEF}_{\text{base,mag}}(L) + \text{INT} \cdot 0.7 + \text{SPI} \cdot 1.0 + \text{DEF}_{\text{equip,mag}}$$
- **Giảm sát thương từ Thủ (tránh cộng dồn vô hạn):**
  $$R_{\text{def}} = \frac{\text{DEF}}{\text{DEF} + K_{\text{def}}(L)}$$
- **Tỷ lệ Bạo kích & Né tránh (có trần mềm):**
  $$P_{\text{crit}} = \operatorname{clamp}\left(\frac{\text{CRIT}}{\text{CRIT} + K_{\text{crit}}(L)} + P_{\text{buff}}, 0, 0.75\right)$$
  $$P_{\text{eva}} = \operatorname{clamp}\left(\frac{\text{EVA}}{\text{EVA} + K_{\text{eva}}(L)} + P_{\text{buff}}, 0, 0.65\right)$$

## 5. Bảng Hằng Số Cân Bằng Theo Cấp Nhân Vật (Lv.0 – Lv.200)

Hàm hằng số liên tục gợi ý cho engine: $K_{\text{def}}(L) = 200 + 28 \cdot L + 0.42 \cdot L^2$.

| Cấp ($L$) | $B_{\text{reborn}}$ | $\text{HP}_{\text{base}}$ | $\text{MP}_{\text{base}}$ | $K_{\text{def}}(L)$ | $K_{\text{crit}}(L)$ | $K_{\text{eva}}(L)$ | $k_{\text{hp}}$ | $k_{\text{mp}}$ | Ghi Chú Cân Bằng |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Lv.0** | $0$ | $300$ | $150$ | $200$ | $140$ | $120$ | $14$ | $10$ | Khởi đầu trắng |
| **Lv.10** | $5$ | $850$ | $420$ | $280$ | $200$ | $180$ | $18$ | $12$ | Làm quen kỹ năng |
| **Lv.20** | $15$ | $1900$ | $850$ | $460$ | $310$ | $280$ | $22$ | $15$ | Phân hóa build đầu |
| **Lv.40** | $35$ | $5200$ | $1950$ | $920$ | $560$ | $500$ | $30$ | $21$ | Lôi đài sơ cấp |
| **Lv.60** | $65$ | $11800$ | $3800$ | $1580$ | $920$ | $820$ | $40$ | $27$ | Tống Kim & kỵ hệ |
| **Lv.80** | $105$ | $23500$ | $6600$ | $2460$ | $1380$ | $1220$ | $52$ | $34$ | Chuẩn bị max skill |
| **Lv.100** | $155$ | $42000$ | $10800$ | $3600$ | $1950$ | $1720$ | $66$ | $42$ | Đỉnh trung - cao cấp |
| **Lv.120** | $220$ | $71000$ | $16800$ | $5050$ | $2640$ | $2320$ | $82$ | $51$ | Chạm mốc skill Lv.20 / Trùng Sinh 1 |
| **Lv.140** | $300$ | $115000$ | $25200$ | $6850$ | $3480$ | $3050$ | $102$ | $62$ | Thông Kinh Mạch |
| **Lv.160** | $400$ | $178000$ | $36500$ | $9050$ | $4480$ | $3920$ | $126$ | $75$ | Trùng Sinh 2 / Bắt đầu trần mềm |
| **Lv.180** | $520$ | $265000$ | $51000$ | $11750$ | $5680$ | $4950$ | $154$ | $90$ | Tối ưu kháng Ngũ Hành |
| **Lv.200** | $660$ | $380000$ | $70000$ | $15000$ | $7100$ | $6150$ | $188$ | $108$ | Trần cấp 200 |

## 6. Hệ Số Ngữ cảnh PvP / PvE Theo Thể Thức

| Thể Thức | `dmg_mod` | `cc_duration_mod` | `heal_mod` | Mục Đích Cân Bằng |
| :--- | :--- | :--- | :--- | :--- |
| **PvE / Boss / Phụ bản** | $1.00$ | $1.00$ | $1.00$ | Giữ nhịp dồn sát thương & dọn quái |
| **Lôi đài 1v1** | $0.78$ | $0.85$ | $0.80$ | Tránh 1-combo kết liễu, đề cao phản đòn |
| **Tống Kim / Chiến trường** | $0.72$ | $0.75$ | $0.85$ | Chống dồn sát thương diện rộng & lag/sốc |
| **Bang chiến / Công thành** | $0.65$ | $0.70$ | $0.90$ | Ưu tiên tiền tuyến đỡ đòn & hồi phục |

## 7. Luồng Tính Sát Thương Từng Bước (Damage Pipeline)

Khi kỹ năng của người tấn công ($A$) trúng mục tiêu ($B$), server/engine chạy theo thứ tự:

1. **Kiểm tra trúng / né:** So sánh Chính xác của $A$ với Né tránh của $B$ (bỏ qua né nếu là kỹ năng khóa mục tiêu/vùng đặc biệt).
2. **Sát thương thô:** $D_0 = (\text{ATK}_{\text{skill}} \cdot m_{\text{skill}} + \text{elem\_atk} \cdot 0.5) \cdot (1 + \text{pct\_dmg\_buff})$.
3. **Phòng thủ & xuyên giáp:** Tính $\text{DEF}_{\text{eff}} = \max(0, \text{DEF}_B \cdot (1 - \text{armor\_shred}) - \text{pen}_A)$, suy ra giảm trừ $R_{\text{def}}$.
4. **Ngũ Hành & Kỵ hệ:** Tính kháng hiệu dụng $\text{RES}_{\text{eff}} = \text{RES}_{B,\text{elem}} - \text{pen}_{\text{elem},A}$, áp dụng hệ số khắc chế/bị khắc và kẹp trong $[0.65, 1.45]$.
5. **Bạo kích:** Nếu bạo kích, nhân thêm $\text{CritDMG}_A - \text{CritRes}_B$ (tối thiểu $1.25\times$).
6. **Ngữ cảnh thể thức & nội tại:** Nhân `dmg_mod` theo thể thức, áp dụng nội tại như *Bá Khí Giang Hồ*.
7. **Tách tài nguyên & khiên:** Nếu có cơ chế chuyển sát thương sang MP (*Tọa Vong Vô Ngã*), trừ phần MP trước; phần dư trừ vào Khiên rồi mới trừ vào HP.

## 8. Quy Tắc Cộng Dồn Buff / Debuff & Khống Chế

- **Cùng nguồn / cùng tên:** Làm mới thời gian (refresh) hoặc cộng dồn tầng theo trần ($5\text{–}6$ tầng).
- **Khác nguồn:** Cộng dồn theo nhóm `FLAT` trước, sau đó nhân `PCT`.
- **Khống chế liên tiếp (CC Chain):** Áp dụng giảm thời lượng (Diminishing Return) nếu mục tiêu vừa dính Choáng/Hoảng loạn trong $3\text{s}$.

## 9. Nhóm Chỉ Số Ngũ Hành, Kháng & Kỵ Hệ

- **Hệ phái (`element`):** `KIM` | `MOC` | `THUY` | `HOA` | `THO`.
- **Tấn công Ngũ Hành (`elem_atk`):** Cộng thêm sát thương theo hệ chủ đạo của kỹ năng.
- **Kháng Ngũ Hành (`elem_res[5]`):** Trần kháng hiệu dụng đề xuất $75\%$ ở Lv.200.
- **Xuyên kháng (`elem_pen`):** Trừ trực tiếp vào kháng mục tiêu trước khi tính giảm sát thương.
- **Trần kỵ hệ cứng:** Giữ trong $[0.65, 1.45]$ để người chơi vẫn có cơ hội lật kèo bằng kỹ năng/trang bị.

## 10. Nhóm Chỉ Số Khống Chế, Tài Nguyên & Chế Độ

| Nhóm | Chỉ Số | Ý Nghĩa Gameplay |
| :--- | :--- | :--- |
| **Khống chế** | `cc_acc` / `cc_res` | Tỷ lệ áp đặt / giảm thời lượng Choáng, Trói, Làm chậm, Hoảng loạn, Phong ấn |
| **Trạng thái** | `dot_dmg` / `dot_res` | Tăng sát thương DOT (Độc, Thiêu đốt) / giảm thời gian DOT |
| **Hấp thụ** | `shield_power` / `shield_taken_mod` | Khuếch đại khiên tạo ra / độ bền khiên khi nhận sát thương |
| **Nhịp chiêu** | `atk_spd` / `cast_spd` / `cdr` | Tốc độ đánh, tốc độ tụ khí, giảm hồi chiêu (trần CDR $\le 40\%$) |
| **Tài nguyên** | `mp_regen` / `rage` / `life_leech` | Hồi nội lực, nộ khí, hút máu từ đòn đánh hoặc kỹ năng |
| **Ngữ cảnh** | `mode_dmg_mod` / `power` | Tách biệt cân bằng theo thể thức & tính điểm công lực/tài phú |

## 11. Công Thức Tính Điểm Công Lực (Power Score)

$$\text{Power} = 0.35\,\text{HP}_{\max} + 0.25\,\text{MP}_{\max} + 2.2\,\text{ATK}_{\text{eff}} + 1.8\,\text{DEF}_{\text{eff}} + 1500\,P_{\text{crit}} + 1200\,P_{\text{eva}} + 4.0\sum \text{RES}_{\text{elem}}$$

## 12. Định Hướng Build Mặc Định Cho 10 Môn Phái

| Phái | Hệ | Stat Ưu Tiên 1 | Stat Ưu Tiên 2 | Ghi Chú Đồng Bộ Kỹ Năng Lv.1–20 & Cấp 0–200 |
| :--- | :--- | :--- | :--- | :--- |
| **Thiếu Lâm** | Kim | VIT | STR | Tối ưu *Bất Diệt Kim Thân*, *Sư Tử Hống*, phản cận chiến |
| **Thiên Vương** | Kim | STR | AGI | Đẩy *Đoạn Hồn Thích*, *Thương Phá Cửu Tiêu*, phá giáp |
| **Đường Môn** | Mộc | AGI | SPI | Tối ưu *Tán Hoa Tiêu*, *Mê Ảnh Tung*, cộng dồn Độc |
| **Ngũ Độc** | Mộc | INT | SPI | Tăng sát thương DOT & *Bách Độc Xuyên Tâm* |
| **Nga Mi** | Thủy | INT | VIT | Tối ưu *Phổ Độ Chúng Sinh*, *Từ Hàng Phổ Độ*, hồi MP |
| **Đoàn Thị** | Thủy | INT | AGI | Đẩy *Lục Mạch Thần Kiếm*, xuyên kháng & tầm đánh |
| **Thiên Nhẫn** | Hỏa | STR | SPI | Tối ưu bạo kích *Ma Diệm Thất Sát*, *Thiên Ma Giải Thể* |
| **Cái Bang** | Hỏa | VIT | STR | Giữ nhịp *Bá Khí Giang Hồ*, *Giáng Long Thập Bát Chưởng* |
| **Côn Lôn** | Thổ | INT | VIT | Tối ưu *Hỗn Nguyên Vô Cực*, khống chế & CDR |
| **Võ Đang** | Thổ | INT | SPI | Nuôi *Tọa Vong Vô Ngã* (trừ sát thương vào MP) & phản đòn |

## 13. Ví Dụ Tính Toán Thực Tế (Võ Đang Lv.120 vs Thiên Nhẫn Lv.120)

- **Thiên Nhẫn** dùng *Liệt Hỏa Tru Tâm* (hệ Hỏa) lên **Võ Đang** (hệ Thổ, có *Tọa Vong Vô Ngã* đang bật $50\% \rightarrow \text{MP}$).
- Hỏa không khắc trực tiếp Thổ nên không chịu phạt kỵ hệ nặng như gặp Thủy.
- Sau bước 1–6 ra sát thương cuối $12500$: bước 7 chia $6250$ trừ vào MP của Võ Đang (nếu MP cạn, phần dư quay lại trừ HP).

## 14. Ví Dụ Cấu Trúc Dữ Liệu Nhân Vật (JSON Schema Rút Gọn)

```json
{
  "character_id": "player_001",
  "sect": "vo_dang",
  "element": "THO",
  "level": 120,
  "reborn_tier": 1,
  "meridian_stage": 3,
  "primary_stats": { "str": 160, "agi": 140, "int": 420, "vit": 250, "spi": 310 },
  "derived_stats": {
    "hp_max": 98500,
    "mp_max": 34200,
    "atk_phy": 1820,
    "atk_mag": 5480,
    "def_phy": 2450,
    "def_mag": 2910,
    "crit_rate": 0.34,
    "crit_dmg": 2.15,
    "eva_rate": 0.24,
    "cdr": 0.22
  },
  "elemental_stats": {
    "elem_atk": 960,
    "elem_pen": 140,
    "elem_res": { "KIM": 48, "MOC": 41, "THUY": 52, "HOA": 49, "THO": 61 },
    "matchup_clamp": [0.65, 1.45]
  },
  "status_stats": {
    "cc_acc": 0.24,
    "cc_res": 0.32,
    "dot_res": 0.44,
    "shield_power": 1.32,
    "mode_dmg_mod": { "pve": 1.0, "duel_1v1": 0.78, "song_jin": 0.72, "guild_war": 0.65 }
  }
}
```