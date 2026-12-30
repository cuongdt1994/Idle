# Hệ Thống Vật Phẩm (Item) Cấp 1 – 200 (Đồng Bộ 10 Phái & Ngũ Hành)

Tài liệu này chuẩn hóa toàn diện kiến trúc vật phẩm cho game Võ Lâm / Kiếm Hiệp: phân loại, phẩm chất, 10 ô trang bị, bảng chỉ số nền theo cấp, trang bị/mật tịch đặc thù 10 môn phái, hệ thống ngọc khảm 5 hệ, bảng cường hóa $+1 \rightarrow +16$ kèm chi phí nguyên liệu, tẩy luyện/khóa dòng, bộ trang bị (Set Bonus), dược phẩm, ma trận `drop_table_id`, chống lạm phát và schema dữ liệu nạp DB/inventory.

## 1. Phân Loại Nhóm Vật Phẩm (`item_category`)

| Mã Nhóm | Tên Gọi | Ví Dụ Điển Hình | Quy Tắc Khóa / Giao Dịch | Stack Tối Đa |
| :--- | :--- | :--- | :--- | :---: |
| `EQUIP` | Trang bị chiến đấu | Binh khí, Giáp, Nón, Đai, Hài, Liên, Bội, Nhẫn, Ấn, Phi phong | Hỗ trợ giao dịch tùy phẩm chất/tinh luyện | 1 |
| `CONSUMABLE` | Dược phẩm & tiêu hao | Kim Sang Dược, Đại Hoàn Đan, Lệnh bài ủy thác, Rương Boss | Thường khóa hoặc giới hạn giao dịch theo sự kiện | 999 |
| `BOOK` | Bí kíp & mật tịch | Mật tịch môn phái, Bí kíp Trùng Sinh, Tàn quyển trấn phái | Rơi theo phái hoặc rương chọn phái | 99 |
| `SOCKET` | Ngọc & hồn thạch | Ngọc Kháng/Xuyên 5 hệ, Hồn thạch tấn công, Ngọc Bạo kích | Tách/ghép được; có thể khóa theo nguồn rơi | 999 |
| `MAT` | Nguyên liệu chế tạo & tu luyện | Huyền thiết, Tinh thạch, Đan Kinh Mạch, Phôi thần binh | Dùng cho cường hóa, khảm, Trùng Sinh | 9,999 |
| `QUEST_EVENT` | Nhiệm vụ & sự kiện | Lệnh bài Tống Kim, Tín vật bang hội, Huy hiệu liên server | Không giao dịch, tự thu hồi khi hết hạn | 999 |

## 2. Phẩm Chất & Mốc Cấp Trang Bị

| Phẩm Chất | Mã | Hệ Số Chỉ Số | Khung Cấp Tiêu Biểu | Số Dòng Op Ngẫu Nhiên | Lỗ Khảm Tối Đa |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Trắng** | `WHITE` | $0.80$ | 1–30 | 0–1 | 0–1 |
| **Lam** | `BLUE` | $1.00$ | 1–89 | 1–2 | 2–3 |
| **Tím** | `PURPLE` | $1.28$ | 40–139 | 2–3 | 3–4 |
| **Hoàng Kim / Trấn Phái** | `GOLD` | $1.62$ | 90–179 | 3–4 | 5 |
| **Thần Binh / Chí Tôn** | `MYTHIC` | $2.05$ | 120–200 | 4–5 (kèm dòng Ngũ Hành đặc thù) | 6 |

## 3. Danh Sách 10 Ô Trang Bị & Đặc Trưng

1. **Binh Khí (`WEAPON`):** Công Ngoại/Nội chính, Tấn công Ngũ Hành, Xuyên giáp/Xuyên kháng.
2. **Y Phục (`ARMOR`):** Thủ Ngoại/Nội chính, HP tối đa, Kháng Ngũ Hành chủ đạo.
3. **Mão (`HELM`):** Kháng hiệu ứng (CC Res), Chính xác, HP.
4. **Yêu Đái (`BELT`):** HP tối đa, Giảm sát thương DOT, Kháng Thổ/Mộc.
5. **Hài (`BOOTS`):** Né tránh, Tốc độ di chuyển, Kháng Làm chậm.
6. **Hạng Liên (`NECKLACE`):** Tỷ lệ Bạo kích, Sát thương Bạo kích, Hồi MP.
7. **Ngọc Bội (`JADE`):** Xuyên kháng Ngũ Hành, Kháng 5 hệ cân bằng.
8. **Nhẫn Trái / Phải (`RING_L` / `RING_R`):** Công Ngũ Hành, Sát thương kỹ năng, Hút máu/nội.
9. **Quan Ấn (`SEAL`):** Cộng cấp kỹ năng/hiệu ứng phái, Giảm hồi chiêu (CDR, trần $40\%$).
10. **Phi Phong (`CLOAK`):** Kháng kỵ hệ, Khiên/Giảm sát thương theo thể thức (Tống Kim, Bang chiến).

## 4. Công Thức Chỉ Số Nền Trang Bị Theo Cấp ($L \in [1, 200]$)

- **Công nền Binh Khí:**
  $$\text{ATK}_{\text{eq}}(L) = \operatorname{round}\left(18 \cdot L^{1.34} \cdot e^{0.0085 \cdot L} \cdot M_{\text{rarity}}\right)$$
- **Thủ nền Y Phục:**
  $$\text{DEF}_{\text{eq}}(L) = \operatorname{round}\left(12 \cdot L^{1.28} \cdot e^{0.008 \cdot L} \cdot M_{\text{rarity}}\right)$$
- **HP nền (Mão / Đai / Y Phục):**
  $$\text{HP}_{\text{eq}}(L) = \operatorname{round}\left(140 \cdot L^{1.55} \cdot e^{0.011 \cdot L} \cdot M_{\text{rarity}}\right)$$
- **Tấn công Ngũ Hành nền (Binh Khí / Nhẫn):**
  $$\text{ELEM\_ATK}_{\text{eq}}(L) = \operatorname{round}\left(4.5 \cdot L^{1.22} \cdot M_{\text{rarity}}\right)$$

## 5. Trang Bị Trấn Phái & Mật Tịch Riêng 10 Môn Phái

| Phái | Hệ | Binh Khí Trấn Phái (Lv.120+) | Bộ Trang Bị Danh Vọng | Mật Tịch / Tuyệt Học Tiêu Biểu | Set Bonus (2 / 4 / 6 Món) |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **Thiếu Lâm** | Kim | *Phục Ma Kim Côn* | *Bất Diệt La Hán* | *Dịch Cân Kinh Quyển Hạ* | $+10\%$ Thủ Kim / $+15\%$ HP / $-10\%$ ST kỵ hệ, $+1$ *Bất Diệt Kim Thân* |
| **Thiên Vương** | Kim | *Phá Quân Đoạn Hồn Thương* | *Bách Chiến Thiên Vương* | *Thiết Huyết Thương Phổ* | $+10\%$ Công Kim / $+12\%$ Xuyên giáp / $-10\%$ ST kỵ hệ, $+1$ *Đoạn Hồn Thích* |
| **Đường Môn** | Mộc | *Bạo Vũ Lê Hoa Nỏ* | *U Minh Ám Khí* | *Vạn Cổ Độc Kinh* | $+10\%$ Công Mộc / $+12\%$ Bạo / $-10\%$ ST kỵ hệ, $+1$ *Cổ Độc Ngưng Tâm* |
| **Ngũ Độc** | Mộc | *Kim Xà Cổ Trượng* | *Thiên Cương Ngũ Độc* | *Bách Độc Tâm Pháp* | $+10\%$ DOT Mộc / $+15\%$ HP / $-10\%$ ST kỵ hệ, $+1$ *Bách Độc Xuyên Tâm* |
| **Nga Mi** | Thủy | *Băng Tâm Ngọc Nữ Kiếm* | *Từ Hàng Phổ Độ* | *Thanh Tâm Phổ Thiện Lục* | $+10\%$ Hồi máu / $+15\%$ MP / $-10\%$ ST kỵ hệ, $+1$ *Phổ Độ Chúng Sinh* |
| **Đoàn Thị** | Thủy | *Lục Mạch Hàn Ngọc Kiếm* | *Thiên Long Hoàng Gia* | *Nhất Dương Chỉ Yếu Quyết* | $+10\%$ Xuyên Thủy / $+12\%$ Bạo / $-10\%$ ST kỵ hệ, $+1$ *Lục Mạch Thần Kiếm* |
| **Thiên Nhẫn** | Hỏa | *Ma Diệm Phần Thiên Đao* | *U Minh Thiên Ma* | *Thiên Ma Giải Thể Lục* | $+10\%$ Công Hỏa / $+14\%$ ST Bạo / $-10\%$ ST kỵ hệ, $+1$ *Ma Diệm Thất Sát* |
| **Cái Bang** | Hỏa | *Đả Cẩu Ngọc Bổng* | *Giáng Long Cửu Chưởng* | *Hàng Long Bát Chưởng Phổ* | $+10\%$ Đốt giáp / $+15\%$ HP / $-10\%$ ST kỵ hệ, $+1$ *Giáng Long Thập Bát Chưởng* |
| **Côn Lôn** | Thổ | *Hỗn Nguyên Lôi Kiếm* | *Thái Cực Côn Lôn* | *Ngũ Hành Đảo Loạn Kinh* | $+10\%$ Khiên / $+12\%$ CDR / $-10\%$ ST kỵ hệ, $+1$ *Hỗn Nguyên Vô Cực* |
| **Võ Đang** | Thổ | *Thái Cực Vô Ngã Kiếm* | *Huyền Vũ Đạo Tông* | *Tọa Vong Vô Ngã Yếu Quyết* | $+10\%$ Thủ Thổ / $+15\%$ MP / $-10\%$ ST kỵ hệ, $+1$ *Tọa Vong Vô Ngã* |

## 6. Hệ Thống Ngọc Khảm 5 Hệ & Hồn Thạch (Lv.1 – Lv.6)

| Cấp Ngọc | Tấn Công Hệ (`FLAT`) | Kháng Hệ (`PCT`) | Xuyên Kháng (`FLAT`) | Hồn Thạch Bạo / Chính Xác | Phí Ghép 3 $\rightarrow$ 1 (Ngân Lượng) | Quy Tắc Ghép / Tách |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Lv.1** | $+45$ | $+2.0\%$ | $+12$ | $+1.2\%$ Bạo / $+80$ CX | 500 | 3 viên cùng cấp $\rightarrow$ 1 viên cấp kế |
| **Lv.2** | $+110$ | $+4.2\%$ | $+28$ | $+2.5\%$ Bạo / $+190$ CX | 2,400 | Tách ngọc không mất cấp nếu dùng *Ly Trần Phù* |
| **Lv.3** | $+210$ | $+7.0\%$ | $+52$ | $+4.2\%$ Bạo / $+360$ CX | 9,500 | Khóa 1 dòng kháng nếu ngọc nguồn bị khóa |
| **Lv.4** | $+360$ | $+10.5\%$ | $+86$ | $+6.4\%$ Bạo / $+600$ CX | 32,000 | Tối đa 2 ngọc cùng loại trên 1 món trang bị |
| **Lv.5** | $+560$ | $+14.5\%$ | $+132$ | $+9.0\%$ Bạo / $+920$ CX | 95,000 | Mở khóa ở mốc Lv.140+ / Kinh Mạch |
| **Lv.6** | $+820$ | $+19.0\%$ | $+190$ | $+12.0\%$ Bạo / $+1,350$ CX | 260,000 | Trần kháng hiệu dụng vẫn giữ trần mềm chống 1-shot |

## 7. Bảng Cường Hóa Trang Bị ($+1$ đến $+16$), Chi Phí & Cơ Chế Bảo Hiểm

| Mốc Cường Hóa | Hệ Số Tăng Chỉ Số Nền | Tỷ Lệ Thành Công Gốc | Nguyên Liệu / Lần Thử | Phí Ngân Lượng | Rủi Ro Khi Thất Bại | Bảo Hộ / Pity |
| :---: | :---: | :---: | :--- | :---: | :--- | :--- |
| $+1 \rightarrow +4$ | $+4.0\%$ / mốc | $100\%$ | $1\text{–}2$ Huyền Thiết Sơ | $1,200 \cdot L$ | Không có | Không cần |
| $+5 \rightarrow +8$ | $+5.5\%$ / mốc | $85\% \rightarrow 65\%$ | $3\text{–}5$ Huyền Thiết Trung | $3,500 \cdot L$ | Giữ mốc | *Huyền Thiết Sơ* |
| $+9 \rightarrow +12$ | $+7.5\%$ / mốc | $50\% \rightarrow 30\%$ | $4\text{–}7$ Huyền Thiết Cao | $9,000 \cdot L$ | Lùi $1$ mốc (không vỡ đồ) | *Hộ Mạch Phù* (Pity $+3\%$/lần) |
| $+13 \rightarrow +16$ | $+10.0\%$ / mốc | $20\% \rightarrow 8\%$ | $6\text{–}10$ Tinh Hoa Thần Binh | $22,000 \cdot L$ | Lùi $1\text{–}2$ mốc hoặc khóa tạm | *Càn Khôn Bảo Giáp* (Max 25 pity) |

- **Kế thừa cường hóa:** Khi thay trang bị cùng ô (ví dụ từ Lv.100 sang Lv.120), có thể chuyển hóa $90\%$ mốc cường hóa (hoặc $100\%$ nếu dùng *Chuyển Tinh Lệnh*).

## 8. Tẩy Luyện, Khóa Dòng & Công Thức Dòng Ngẫu Nhiên (Affix)

- **Giá trị dòng ngẫu nhiên (roll):**
  $$V_{\text{affix}} = \operatorname{round}\left(B_{\text{affix}}(\text{tier}) \cdot M_{\text{rarity}} \cdot r\right), \quad r \in [0.85, 1.15]$$
- **Tẩy luyện (reroll):** Chỉ đổi các dòng **không bị khóa**; số lượng nguyên liệu tẩy tăng theo số dòng khóa (1 khóa $\times 2$, 2 khóa $\times 4$, 3 khóa $\times 8$).
- **Nhóm dòng đặc thù theo ô:**
  - `WEAPON` / `RING`: `skill_dmg_pct`, `crit_rate_pct`, `elem_pen_flat`, `life_leech_pct`
  - `ARMOR` / `HELM` / `BELT`: `hp_pct`, `cc_res_pct`, `dot_res_pct`, `elem_res_pct`
  - `BOOTS`: `move_spd_pct`, `eva_pct`, `slow_res_pct`
  - `SEAL` / `CLOAK`: `cdr_pct`, `mode_dmg_mod_pct`, `shield_power_pct`

## 9. Dược Phẩm & Tiêu Hao (Đồng Bộ Cơ Chế Chiến Đấu)

| Mã Item | Tên Vật Phẩm | Nhóm Cấp | Công Dụng | Hồi Chiêu / Hạn Chế |
| :--- | :--- | :---: | :--- | :--- |
| `POT_HP_01` | Kim Sang Dược (Sơ) | 1–59 | Hồi $25\%$ HP tức thì + $5\%$/s trong 3s | CD 8s, không dùng khi trọng thương đặc biệt |
| `POT_HP_02` | Đại Hoàn Đan | 60–139 | Hồi $28\%$ HP + xóa 1 tầng Độc/Thiêu đốt | CD 10s |
| `POT_HP_03` | Cửu Chuyển Hoàn Hồn Đan | 140–200 | Hồi $32\%$ HP + Khiên $10\%$ HP trong 3s | CD 12s, giới hạn Tống Kim |
| `POT_MP_01` | Thanh Tâm Thủy | 1–200 | Hồi $35\%$ MP tối đa (quan trọng cho Võ Đang) | CD 8s |
| `SCROLL_TELE` | Hồi Thành Phù | 1–200 | Dịch chuyển về thành (hủy nếu trúng đòn trong 2s) | Cấm dùng trong khu tranh chấp đang PK |

## 10. Ma Trận Rơi Đồ Chi Tiết Theo `drop_table_id` (Khớp `monsters_1_200.md`)

| `drop_table_id` | Nhóm Cấp | Tỷ Lệ Rơi Nền (Thường) | Tỷ Lệ Rơi Hiếm (Tinh Anh) | Tỷ Lệ Cực Hiếm (Boss) | Pity / Bảo Hiểm & Giới Hạn |
| :--- | :---: | :--- | :--- | :--- | :--- |
| `DROP_CL_01_49` | 1–49 | Ngân lượng, `POT_HP_01`, Đá rèn sơ ($18\%$) | Mảnh Lam ($12\%$), Bí kíp sơ ($4\%$) | Trang bị Lam/Tím ($25\%$), Lệnh bài | Boss 2 lần/ngày; không giới hạn quái thường |
| `DROP_CL_50_89` | 50–89 | Mảnh Tím ($8\%$), Huyền thiết ($14\%$) | Bí kíp trung ($5\%$), Ngọc Lv.1–2 ($9\%$) | Trấn phái/Tím ($18\%$), Hồn thạch | Pity Tinh Anh: 40 lần |
| `DROP_CL_90_119` | 90–119 | Mảnh 9x ($7\%$), Điểm Tống Kim | Ngọc xuyên/kháng Lv.3 ($8\%$), Mảnh mật tịch | Trang bị 9x ($15\%$), Mật tịch | Giới hạn tuần cho acc phụ |
| `DROP_CL_120_159` | 120–159 | NL Trùng Sinh 1 ($10\%$), Thông Mạch Hoàn | Hồn thạch cao ($7\%$), Mảnh thần binh | Trang bị bậc cao ($12\%$), Bí kíp TS | Pity Boss: 15 lần nhận rương |
| `DROP_CL_160_200` | 160–200 | NL Trùng Sinh 2+ ($9\%$), Tinh hoa hệ | Phôi thần binh ($5\%$), Ngọc Lv.5–6 ($6\%$) | Tuyệt học ($8\%$), Ấn/Phi phong cuối | Rơi khóa/giao dịch theo sự kiện |

## 11. Chống Lạm Phát & Quy Tắc Giao Dịch / Đấu Giá

- **Phân tách tiền tệ:** Ngân lượng khóa (dùng cho cường hóa/tẩy luyện cơ bản) vs Ngân lượng giao dịch (thuế sàn đấu giá $5\text{–}8\%$, đốt phí niêm yết).
- **Chống farm đa acc:** Vật phẩm rơi từ bãi `SOLO` thấp hơn cấp nhân vật $> 15$ tự động chuyển sang dạng `BOUND_ON_PICKUP`.
- **Hạn ngạch khóa/mở:** Trang bị `GOLD` / `MYTHIC` từ Boss bang có thể đấu giá nội bộ trước khi mở liên server.

## 12. Cấu Trúc Dữ Liệu Vật Phẩm & Instance Hành Trang (JSON)

```json
{
  "item_id": "EQ_WPN_120_THUY_01",
  "name": "Lục Mạch Hàn Ngọc Kiếm",
  "category": "EQUIP",
  "slot": "WEAPON",
  "set_id": "SET_DOAN_THI_120",
  "rarity": "GOLD",
  "req_level": 120,
  "req_reborn": 1,
  "sect_restriction": ["doan_thi", "nga_mi"],
  "element": "THUY",
  "sockets": 5,
  "enhance_max": 16,
  "base_stats": {
    "atk_mag": 4850,
    "elem_atk": 720,
    "elem_pen": 115
  },
  "instance": {
    "uid": "inst_982341",
    "enhance_level": 11,
    "transfer_ready": true,
    "pity_fail_count": 0,
    "locked": true,
    "socketed_gems": ["GEM_THUY_PEN_04", "GEM_THUY_ATK_04", "GEM_CRIT_03"],
    "rolled_affixes": [
      { "stat": "skill_dmg_pct", "value": 8.4, "locked": true },
      { "stat": "mp_regen_pct", "value": 12.0, "locked": false }
    ]
  },
  "trade_policy": {
    "bind_on_pickup": false,
    "bind_on_equip": true,
    "auctionable": true,
    "auction_tax_pct": 6.0
  }
}
```