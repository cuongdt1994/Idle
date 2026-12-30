# Danh Sách Quái, Thuộc Tính & EXP (Đồng Bộ 200 Bản Đồ)

Tài liệu này chuẩn hóa toàn diện hệ thống quái vật cho game Võ Lâm / Kiếm Hiệp (cấp 1–200), bao gồm **tên quái theo từng cụm map**, **chỉ số đầy đủ**, **EXP quái**, **cấu hình hồi sinh**, **AI / hành vi chiến đấu**, **bảng rơi vật phẩm theo bậc**, **bộ kỹ năng Boss dã ngoại**, **công thức phân bổ tổ đội/chống ks** và **đặc tả dữ liệu nạp DB/engine**.

## 1. Công Thức Tính Thuộc Tính & EXP Quái

### 1.1. Hệ số loại quái (`mob_tier_mod`)
- `NORMAL` (Quái thường): `hp = 1.0`, `atk = 1.0`, `def = 1.0`, `exp = 1.0`, `spawn_cd = 12s`, `drop_mod = 1.0`, `aggro_type = PASSIVE_OR_SHORT`
- `PARTY_MOB` (Quái bãi tổ đội): `hp = 2.1`, `atk = 1.3`, `def = 1.25`, `exp = 1.9`, `spawn_cd = 15s`, `drop_mod = 1.6`, `aggro_type = LINKED_GROUP`
- `ELITE` (Tinh anh / Đầu mục): `hp = 3.2`, `atk = 1.45`, `def = 1.45`, `exp = 2.8`, `spawn_cd = 45s`, `drop_mod = 3.5`, `aggro_type = SKILL_ENABLED`
- `SUB_BOSS` (Thủ lĩnh khu vực): `hp = 9.5`, `atk = 1.85`, `def = 1.8`, `exp = 6.5`, `spawn_cd = 180s`, `drop_mod = 9.0`, `aggro_type = PHASE_2`
- `FIELD_BOSS` (Boss dã ngoại): `hp = 28.0`, `atk = 2.4`, `def = 2.2`, `exp = 18.0`, `spawn_cd = 1800s`, `drop_mod = 25.0`, `aggro_type = WORLD_EVENT`

### 1.2. Chỉ số nền quái theo cấp $L \in [1, 200]$
- $\text{HP}_{\text{mob}}(L) = \operatorname{round}\left(180 \cdot L^{1.62} \cdot e^{0.014 \cdot L}\right)$
- $\text{ATK}_{\text{phy}}(L) = \operatorname{round}\left(24 \cdot L^{1.28} \cdot e^{0.009 \cdot L}\right)$, $\text{ATK}_{\text{mag}}(L) = \operatorname{round}\left(0.93 \cdot \text{ATK}_{\text{phy}}(L)\right)$
- $\text{DEF}_{\text{phy}}(L) = \operatorname{round}\left(14 \cdot L^{1.22} \cdot e^{0.008 \cdot L}\right)$, $\text{DEF}_{\text{mag}}(L) = \operatorname{round}\left(0.94 \cdot \text{DEF}_{\text{phy}}(L)\right)$
- $\text{ACC}_{\text{mob}}(L) = \operatorname{round}\left(90 + 18 \cdot L^{1.15}\right)$
- $\text{EVA}_{\text{mob}}(L) = \operatorname{round}\left(40 + 11 \cdot L^{1.12}\right)$
- $\text{CRIT}_{\text{mob}}(L) = \operatorname{clamp}\left(3.0 + 0.08 \cdot L, 3.0, 19.0\right)\%$
- $\text{RES}_{\text{base}}(L) = \operatorname{clamp}\left(5 + 0.24 \cdot L, 5, 68\right)\%$
- $\text{CC\_RES}_{\text{mob}}(L) = \operatorname{clamp}\left(0.05 + 0.0022 \cdot L, 0.05, 0.49\right)$

### 1.3. Hệ số kháng Ngũ Hành nội bộ của quái (theo hệ chủ đạo $E$)
- Hệ chủ đạo $E$: $\text{RES}_{\text{base}} + 12\%$ (trần $75\%$)
- Hệ tương sinh buff cho $E$: $\text{RES}_{\text{base}} + 5\%$
- Hệ khắc chế $E$: $\text{RES}_{\text{base}} - 8\%$ (tối thiểu $0\%$)
- Hệ bị $E$ khắc chế: $\text{RES}_{\text{base}} + 8\%$
- Hệ còn lại: $\text{RES}_{\text{base}}$

### 1.4. Công thức EXP thực nhận & phân bổ tổ đội
$$\text{EXP}_{\text{gain}} = \operatorname{round}\left(\frac{\text{EXP}_{\text{level}}(L)}{55} \cdot m_{\text{tier}} \cdot m_{\text{gap}} \cdot m_{\text{party\_elem}} \cdot m_{\text{zone}} \cdot m_{\text{split}}\right)$$
- $m_{\text{gap}}$ (anti-boost): chênh $\le 5 \rightarrow 1.00$; $6\text{–}15 \rightarrow 0.65$; $> 15 \rightarrow 0.25$.
- $m_{\text{party\_elem}}$: $+4\%$ mỗi hệ Ngũ Hành khác nhau trong tổ đội (tối đa $1.20$).
- $m_{\text{zone}}$: bãi thường $1.00$, tranh chấp/liên server $1.15$, phụ bản đặc biệt $1.25$.
- $m_{\text{split}}$ (chia EXP trong party $N$ người cùng khu vực): $1 \rightarrow 1.00$, $2 \rightarrow 0.72$, $3 \rightarrow 0.56$, $4 \rightarrow 0.46$, $5 \rightarrow 0.40$ (nhưng tổng EXP tạo ra từ 1 quái `PARTY_MOB` cao hơn gấp $2.0\times$ so với `SOLO` để khuyến khích đánh nhóm).

## 2. Bảng Mốc Chỉ Số & EXP Quái Chi Tiết (Mỗi 10 Cấp)

| Cấp $L$ | HP Thường | Công Ngoại / Nội | Thủ Ngoại / Nội | Chính Xác / Né | Tốc Đánh | Kháng Nền | CC Res | EXP `SOLO` | EXP `PARTY` | EXP `ELITE` | EXP `BOSS` |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | 183 | 24 / 22 | 14 / 13 | 108 / 51 | 1.00 | 5.2% | 5.2% | 3 | 5 | 8 | 54 |
| **10** | 8,690 | 501 / 465 | 253 / 238 | 344 / 185 | 1.02 | 7.4% | 7.2% | 393 | 747 | 1,100 | 7,074 |
| **20** | 30,680 | 1,342 / 1,248 | 631 / 595 | 660 / 352 | 1.04 | 9.8% | 9.4% | 2,095 | 3,981 | 5,866 | 37,710 |
| **30** | 68,450 | 2,480 / 2,310 | 1,110 / 1,045 | 1,015 / 539 | 1.06 | 12.2% | 11.6% | 6,086 | 11,563 | 17,041 | 109,548 |
| **40** | 125,400 | 3,860 / 3,590 | 1,690 / 1,590 | 1,398 / 741 | 1.08 | 14.6% | 13.8% | 13,519 | 25,686 | 37,853 | 243,342 |
| **50** | 206,800 | 5,580 / 5,190 | 2,390 / 2,250 | 1,804 / 953 | 1.10 | 17.0% | 16.0% | 25,662 | 48,758 | 71,854 | 461,916 |
| **60** | 318,900 | 7,720 / 7,180 | 3,210 / 3,020 | 2,229 / 1,175 | 1.12 | 19.4% | 18.2% | 43,901 | 83,412 | 122,923 | 790,218 |
| **70** | 468,200 | 10,310 / 9,590 | 4,180 / 3,930 | 2,671 / 1,405 | 1.14 | 21.8% | 20.4% | 69,756 | 132,536 | 195,317 | 1,255,608 |
| **80** | 652,400 | 13,210 / 12,280 | 5,280 / 4,960 | 3,128 / 1,642 | 1.16 | 24.2% | 22.6% | 104,898 | 199,306 | 293,714 | 1,888,164 |
| **90** | 886,500 | 16,640 / 15,470 | 6,520 / 6,130 | 3,598 / 1,886 | 1.18 | 26.6% | 24.8% | 173,316 | 329,300 | 485,285 | 3,119,688 |
| **100** | 1,168,000 | 20,480 / 19,050 | 7,940 / 7,460 | 4,080 / 2,135 | 1.20 | 29.0% | 27.0% | 249,167 | 473,417 | 697,668 | 4,485,006 |
| **110** | 1,508,000 | 24,860 / 23,120 | 9,510 / 8,940 | 4,573 / 2,390 | 1.22 | 31.4% | 29.2% | 349,244 | 663,564 | 977,883 | 6,286,392 |
| **120** | 1,925,000 | 29,740 / 27,660 | 11,250 / 10,580 | 5,076 / 2,649 | 1.24 | 33.8% | 31.4% | 565,175 | 1,073,833 | 1,582,490 | 10,173,150 |
| **130** | 2,415,000 | 35,180 / 32,720 | 13,190 / 12,400 | 5,588 / 2,913 | 1.26 | 36.2% | 33.6% | 772,162 | 1,467,108 | 2,162,054 | 13,898,916 |
| **140** | 2,994,000 | 41,210 / 38,320 | 15,280 / 14,360 | 6,109 / 3,181 | 1.28 | 38.6% | 35.8% | 1,037,662 | 1,971,558 | 2,905,454 | 18,677,916 |
| **150** | 3,680,000 | 47,850 / 44,500 | 17,590 / 16,530 | 6,637 / 3,453 | 1.30 | 41.0% | 38.0% | 1,373,924 | 2,610,456 | 3,846,987 | 24,730,632 |
| **160** | 4,485,000 | 55,120 / 51,260 | 20,110 / 18,900 | 7,173 / 3,729 | 1.32 | 43.4% | 40.2% | 2,131,651 | 4,050,137 | 5,968,623 | 38,369,718 |
| **170** | 5,420,000 | 63,080 / 58,660 | 22,860 / 21,490 | 7,716 / 4,008 | 1.34 | 45.8% | 42.4% | 2,773,465 | 5,269,584 | 7,765,702 | 49,922,370 |
| **180** | 6,512,000 | 71,740 / 66,720 | 25,820 / 24,270 | 8,266 / 4,290 | 1.36 | 48.2% | 44.6% | 3,576,735 | 6,795,797 | 10,014,858 | 64,381,230 |
| **190** | 7,760,000 | 81,120 / 75,440 | 29,040 / 27,300 | 8,822 / 4,576 | 1.38 | 50.6% | 46.8% | 4,575,276 | 8,693,024 | 12,810,773 | 82,354,968 |
| **200** | 9,210,000 | 91,350 / 84,960 | 32,500 / 30,550 | 9,384 / 4,864 | 1.40 | 53.0% | 49.0% | — | — | — | — |

## 3. Hồ Sơ AI Chiến Đấu (`ai_profile`) Chi Tiết

| Mã AI | Nhịp Tấn Công | Tầm Aggro / Leash | Kỹ Năng Tiêu Biểu | Cách Phá Giải Của Người Chơi |
| :--- | :---: | :---: | :--- | :--- |
| `PASSIVE_SWARM` | 2.2s | 6m / 18m | Cắn thường, gọi đàn nhẹ | Dọn AOE, kỵ hệ cơ bản |
| `POISON_STALKER` | 2.0s | 7m / 20m | Phun độc 3 tầng, áp sát | Giải độc, đứng rìa cụm |
| `RANGED_KITE` | 2.4s | 10m / 24m | Bắn tầm xa, lùi khi áp sát | Lướt áp sát, kéo vào góc |
| `CHARGE_KNOCK` | 2.1s | 8m / 22m | Lao húc đẩy lùi | Miễn khống chế / phản đòn |
| `SLOW_ZONE` | 2.3s | 8m / 22m | Rải vũng làm chậm 4s | Tăng tốc, giải chậm |
| `ARMOR_BURN` | 2.0s | 8m / 22m | Đốt giáp 20%, đòn nóng | Khiên hấp thụ, dồn nhanh |
| `GUARD_SHIELD_SLAM` | 2.5s | 7m / 20m | Bật khiên ngắn, đập đất | Xuyên giáp, phá buff |
| `CC_RESIST_BURST` | 1.9s | 8m / 22m | Xả liên kích khi máu <50% | Giữ hồi chiêu phòng thủ |
| `LINE_TELEGRAPH` | 2.6s | 11m / 26m | Tia kiếm báo trước 1.2s | Né ngang khỏi đường chỉ thị |
| `RES_WALL_TURRET` | 2.4s | 10m / 25m | Tăng kháng 5s, bắn nổ | Xuyên kháng, tổ đội đa hệ |
| `FLANK_BLIND` | 1.8s | 9m / 22m | Vòng sau lưng, gây Mù | Tăng Chính xác, khóa mục tiêu |
| `AGGRO_TANK_AOE` | 2.2s | 8m / 24m | Khiêu khích + dậm vòng | Tank giữ aggro, buff hồi máu |
| `BUFF_DISPEL_CHECK` | 2.1s | 9m / 24m | Tự buff kháng/khiên | Xóa buff/cướp buff |
| `CAVALRY_PIERCE` | 1.7s | 12m / 28m | Đột kích xuyên thủ | Giữ khoảng cách, phản đòn |
| `DOT_ROOT_SPREAD` | 2.0s | 9m / 24m | Trói chân + lan độc | Kháng Mộc, giảm DOT |
| `FREEZE_NOVA` | 2.5s | 10m / 25m | Bão băng quanh tâm | Giải đóng băng, dồn Hỏa |
| `SAND_BLIND_LOCK` | 2.1s | 10m / 25m | Bão cát giảm chính xác | DOT, kỹ năng khóa mục tiêu |
| `REGEN_SEAL_CHECK` | 2.2s | 9m / 24m | Hồi máu định kỳ | Phong ấn hồi máu / giảm hồi |
| `DUAL_DMG_PHASE` | 1.9s | 10m / 26m | Đổi Ngoại/Nội mỗi 10s | Cân bằng Thủ Ngoại & Thủ Nội |
| `FIVE_ELEM_NEXUS` | 1.8s | 12m / 30m | Xoay 5 hệ, đảo kháng | Tổ đội đủ 5 hệ tương sinh |

## 4. Danh Sách Quái Chi Tiết Theo 20 Cụm Bản Đồ (`MAP_001` – `MAP_200`)

| Cụm Map | Cấp | Mã Quái Nền | Quái Thường (`SOLO`) | Quái Tổ Đội (`PARTY`) | Tinh Anh (`ELITE`) | Thủ Lĩnh / Boss | Hệ Chủ Đạo | AI Profile | Cơ Chế Chiến Đấu & Điểm Yếu |
| :---: | :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `001–010` | 1–12 | `MOB_001` | Thảo Dã Lang, Thiết Cẩu, Ngư Yêu Con | Sơn Tặc Vặt, Thủy Tặc Nhỏ | Đầu Mục Bìa Rừng | Lò Yêu Vương | 5 Hệ | `PASSIVE_SWARM` | AI thụ động, không khống chế cứng; dễ phá bằng kỵ hệ |
| `011–020` | 10–24 | `MOB_011` | Trúc Lâm Xà, Đầm Yêu, Thạch Thú | Trúc Yêu Bầy, Hang Tặc | Sơn Tinh Trà Độc | Đồng Nhân Trưởng | Mộc/Thổ | `POISON_STALKER` | Cộng dồn độc nhẹ; ưu tiên giải độc hoặc đứng tầm xa |
| `021–030` | 18–34 | `MOB_021` | Thủy Binh, Đạo Chích, Hồ Yêu | Hải Tặc Bến, Hộ Tháp Vệ | Thủ Tháp Tướng | Thủy Long Hồn | Thủy/Kim | `RANGED_KITE` | Có quái bắn tầm xa; cần kéo cụm vào góc khuất |
| `031–040` | 28–44 | `MOB_031` | Nham Lang, Thiết Binh, Tùng Yêu | Thiết Kỵ, Đồn Trưởng | Cổ Tùng Ma | Nham Tướng Lửa | Thổ/Hỏa | `CHARGE_KNOCK` | Đẩy lùi nhẹ; bãi Party cần 1 cận chiến mở giao tranh |
| `041–050` | 38–54 | `MOB_041` | Lau Yêu, Quỷ Tăng, Sa Quái | Đầm Phỉ, Công Tượng Ma | Đảo Chủ Ma | U Thủy Đế | Mộc/Thủy | `SLOW_ZONE` | Làm chậm vùng; nên mang kỹ năng giải trừ/tăng tốc |
| `051–060` | 48–64 | `MOB_051` | Hỏa Lang, Ngục Quỷ, Tro Linh | Viêm Tướng, Luyện Kim Ma | Cai Ngục Hỏa | Hỏa Phụng Tàn | Hỏa/Kim | `ARMOR_BURN` | Đốt giáp; hệ Thủy khắc chế mạnh nhưng chú ý phản công |
| `061–070` | 58–74 | `MOB_061` | Thiết Binh, Đạo Phỉ, Cống Quái | Cấm Vệ Ma, Thủ Thành Ma | Giáo Đầu Thiết | Biện Kinh Ma Soái | Kim/Thổ | `GUARD_SHIELD_SLAM` | Thủ cao; ưu tiên kỹ năng xuyên giáp & phá phòng thủ |
| `071–080` | 68–84 | `MOB_071` | Thạch Nhân, Thi Giáp, Băng Thi | Thi Vương, Độc Sư Cổ | Tế Sư Mộ | Thành Đô Thi Hoàng | Thổ/Hỏa | `CC_RESIST_BURST` | Kháng CC ngắn; không nên dồn chuỗi choáng liên tiếp |
| `081–090` | 78–94 | `MOB_081` | Kiếm Hồn, Lôi Nham, Phong Yêu | Kiếm Trận, Cuồng Phong Ma | Kiếm Tông Ma | Lôi Thần Kiếm Các | Kim/Thổ | `LINE_TELEGRAPH` | Đòn quét đường thẳng; né hướng chỉ thị trước khi nổ |
| `091–100` | 88–104 | `MOB_091` | Băng Lang, Viêm Binh, Thiết Thủ | Băng Kỵ, Quan Tướng Ma | Băng Vương Môn | Nhạn Môn Tướng | Thủy/Hỏa | `RES_WALL_TURRET` | Kháng 24–29%; bắt buộc có xuyên kháng hoặc buff đội |
| `101–110` | 98–114 | `MOB_101` | Nham Yêu, Kiếm Ma, Vân Linh | Rừng Kiếm Ma, Kiếm Hộ Pháp | Thiên Vân Ma | Hoa Sơn Kiếm Tiên | Thổ/Mộc | `FLANK_BLIND` | Áp sát & giảm chính xác; tăng Thân Pháp/Chính xác |
| `111–120` | 108–122 | `MOB_111` | Hỏa Vệ, Kim Giáp, U Lăng Linh | Hoàng Kim Vệ, Khôi Lỗi Vua | Minh Thủy Ma | Hoàng Lăng Chi Chủ | Hỏa/Kim | `AGGRO_TANK_AOE` | Bãi Party trâu; cần tank giữ aggro & buff khiên/hồi máu |
| `121–130` | 118–134 | `MOB_121` | Tà Tăng, Thạch Linh, Hỏa Tăng | La Hán Ma, Viêm La Hán | Thiền Ma Mộc | Tung Sơn Ma Tăng | Kim/Thổ | `BUFF_DISPEL_CHECK` | Tự buff kháng; dùng kỹ năng xóa buff/phá hiệu ứng |
| `131–140` | 128–144 | `MOB_131` | Thiết Kỵ, Hỏa Kỵ, Sa Lang | U Kỵ Tướng, Sa Vương Ma | Mạc Tế Sư | Mạc Bắc Khả Hãn | Kim/Hỏa | `CAVALRY_PIERCE` | Đòn kỵ binh xuyên giáp; giữ khoảng cách hoặc phản đòn |
| `141–150` | 138–154 | `MOB_141` | Cổ Trùng, Huyết Nhện, Độc Thủy | Độc Vương, Nhện Hậu Ma | Cổ Viêm Vương | Vạn Độc Cổ Thần | Mộc/Thủy | `DOT_ROOT_SPREAD` | DOT nặng & trói; ưu tiên kháng Mộc + giảm thời gian DOT |
| `151–160` | 148–164 | `MOB_151` | Huyền Băng, Kính Hồn, Tuyết Nham | Băng Hoàng Ma, Băng Giáp Tướng | Băng Chí Tôn | Hàn Băng Đế Quân | Thủy/Kim | `FREEZE_NOVA` | Đóng băng diện rộng; hệ Hỏa cần xuyên kháng & giải CC |
| `161–170` | 158–174 | `MOB_161` | Sa Ma, Ốc Yêu, Kim Sa Binh | Sa Hoàng Ma, Sa Thiết Tướng | Bão Hỏa Ma | Tây Vực Sa Bá | Hỏa/Thổ | `SAND_BLIND_LOCK` | Bão cát gây Mù; duy trì DOT & kỹ năng khóa mục tiêu |
| `171–180` | 168–184 | `MOB_171` | Mộc Yêu, Độc Thác Linh, Cổ Kỳ | Cổ Mộc Tướng, Địa Cổ Vương | Kỳ Thánh Ma | Nam Cương Cổ Hoàng | Mộc/Thổ | `REGEN_SEAL_CHECK` | Hồi máu theo chu kỳ; dùng hiệu ứng giảm hồi máu/phong ấn |
| `181–190` | 178–194 | `MOB_181` | Viêm Hộ Pháp, U Hồn, Điện Thạch | Viêm Ma Tướng, Huyết Viêm Ma | Viêm Đế Ma | Viêm Ma Tôn Chủ | Hỏa/Kim | `DUAL_DMG_PHASE` | Sát thương hỗn hợp Ngoại/Nội; cân bằng cả 2 loại thủ |
| `191–200` | 188–200 | `MOB_191` | Thiên Thạch, Thiên Kim, Thiên Thủy | Thiên Tướng Kim, Thiên Mộc Ma | Huyền Hoàng Vệ | Huyền Hoàng Chí Tôn | Hỗn Hợp | `FIVE_ELEM_NEXUS` | Kháng 48–53%; tối ưu tổ đội đủ 5 hệ tương sinh |

## 5. Cấu Hình Hồi Sinh, Phân Bổ Bãi & Cơ Chế Tranh Chấp

- **Bãi `SOLO`:** 6–8 quái thường/cụm, 0–1 tinh anh; phù hợp treo máy hoặc dọn nhanh bằng kỹ năng hồi chiêu ngắn.
- **Bãi `PARTY`:** 10–14 quái tổ đội + 2 tinh anh; thưởng tương sinh 5 hệ lên tới $+20\%$ EXP.
- **Cơ chế chống ks / tranh chấp:**
  - Quái `SOLO`: khóa chủ sở hữu theo sát thương đầu hoặc đòn mở giao tranh trong $10\text{s}$ (hết thời gian chuyển về người gây sát thương cao nhất).
  - Quái `PARTY`: chia EXP/drop theo tổ đội có đóng góp $\ge 25\%$ HP quái; nếu vượt mốc $25\%$ mà khác bang/địch, áp dụng cờ PK theo quy tắc bản đồ.
  - **Chống farm chiếm chỗ:** Nếu quái không nhận sát thương sau $45\text{s}$ kể từ lúc aggro, tự reset về vị trí gốc và hồi đầy HP.

## 6. Bộ Kỹ Năng Boss Dã Ngoại Theo Mốc (Lv.50 / 100 / 150 / 200)

| Mốc Boss | Tên Tiêu Biểu | Kỹ Năng 1 (Cấu Rỉa) | Kỹ Năng 2 (Khống Chế / Cơ Chế) | Cuồng Nộ (HP $< 25\%$) | Quy Tắc Nhận Thưởng |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **Lv.50** | **U Thủy Đế** | *Hàn Ba Trảm* (quét quạt gây $180\%$ ST Thủy) | *Vòng Xoáy Đầm* (kéo & làm chậm $45\%$ trong 3s) | Tăng $20\%$ tốc đánh, gọi 2 Độc Ngư | Top 3 tổ đội + đòn kết liễu |
| **Lv.100** | **Nhạn Môn Tướng** | *Phá Quan Kích* (đâm thẳng xuyên giáp $220\%$ ST Kim) | *Hiệu Lệnh Băng Hỏa* (chia 2 vùng sát thương đối lập) | Giảm $25\%$ sát thương nhận, phản $15\%$ | Đóng góp $\ge 5\%$ + rương bang |
| **Lv.150** | **Hàn Băng Đế Quân** | *Vạn Lý Băng Phong* (nổ vòng $260\%$ ST Thủy) | *Giam Cầm Hàn Tinh* (đóng băng 2s mục tiêu xa nhất) | Tự tạo khiên $20\%$ HP, tăng $30\%$ xuyên kháng | Đấu giá bang + bảo hiểm cá nhân |
| **Lv.200** | **Huyền Hoàng Chí Tôn** | *Ngũ Hành Quy Nguyên* (xoay 5 hệ $310\%$ ST) | *Phá Trận Tương Khắc* (đảo tạm kháng hệ của mục tiêu) | Tăng $35\%$ công, mở vùng sát thương liên tục | Liên server loot + danh hiệu |

## 7. Bảng Rơi Vật Phẩm Chi Tiết Theo Nhóm Cấp (`drop_table_id`)

| Nhóm Cấp | `drop_table_id` | Vật Phẩm Nền (Thường) | Vật Phẩm Hiếm (Tinh Anh) | Vật Phẩm Cực Hiếm (Boss) | Giới Hạn / Bảo Hiểm |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1–49** | `DROP_CL_01_49` | Ngân lượng, thuốc hồi phục, đá rèn sơ | Mảnh trang bị Lam, bí kíp sơ | Trang bị Lam/Tím hoàn chỉnh, lệnh bài | Không giới hạn nền; Boss 2 lần/ngày |
| **50–89** | `DROP_CL_50_89` | Mảnh Tím, huyền thiết, tinh thạch | Bí kíp trung, ngọc kháng Lv.1–2 | Trang bị Tím/trấn phái, hồn thạch | Pity Tinh Anh: 40 lần không rơi |
| **90–119** | `DROP_CL_90_119` | Mảnh 9x, tinh thạch, điểm Tống Kim | Ngọc xuyên/kháng Lv.3, mảnh mật tịch | Trang bị 9x, mật tịch hoàn chỉnh | Giới hạn rơi mảnh tuần cho tài khoản phụ |
| **120–159** | `DROP_CL_120_159` | Nguyên liệu Trùng Sinh 1, đan Kinh Mạch | Hồn thạch cao, mảnh thần binh | Trang bị bậc cao, bí kíp Trùng Sinh | Pity Boss: 15 lần nhận rương bảo hiểm |
| **160–200** | `DROP_CL_160_200` | Nguyên liệu Trùng Sinh 2+, tinh hoa hệ | Phôi thần binh, ngọc Lv.5–6 | Bí kíp tuyệt học, ấn/phi phong cuối | Rơi khóa/giao dịch tùy theo sự kiện |

## 8. Cấu Trúc Dữ Liệu Quái Mẫu (JSON)

```json
{
  "mob_id": "MOB_065_ELITE",
  "name": "Thạch Vệ Đầu Mục",
  "map_id": "MAP_066",
  "mode": "PARTY",
  "level": 68,
  "element": "THO",
  "tier": "ELITE",
  "ai_profile": "GUARD_SHIELD_SLAM",
  "spawn": { "count": 2, "respawn_sec": 45, "aggro_radius": 8.0, "leash_radius": 24.0, "idle_reset_sec": 45 },
  "stats": {
    "hp": 1445000,
    "atk_phy": 14200,
    "atk_mag": 9800,
    "def_phy": 5800,
    "def_mag": 4900,
    "acc": 2580,
    "eva": 1360,
    "atk_spd": 1.14,
    "crit_rate": 0.084,
    "elem_res": { "KIM": 26, "MOC": 16, "THUY": 34, "HOA": 24, "THO": 42 },
    "cc_res": 0.25
  },
  "rewards": {
    "exp_base": 182400,
    "silver_min": 420,
    "silver_max": 780,
    "drop_table_id": "DROP_CL_60_75_PARTY",
    "pity_group": "ELITE_50_89"
  }
}
```