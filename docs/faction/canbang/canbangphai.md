# Bảng Cân Bằng Tổng Hợp Hệ Thống Kỹ Năng (10 Môn Phái)

Tài liệu này tổng hợp cấu trúc bộ kỹ năng (mỗi phái 7 chủ động + 3 bị động = 10 kỹ năng), chỉ số đại diện, cơ chế Ngũ Hành tương sinh - tương khắc và công thức cân bằng kỵ hệ.

## 1. Ma Trận Ngũ Hành & Kỵ Hệ

| Hệ | Khắc Chế (+Sát Thương) | Bị Khắc (+Sát Thương Nhận) | Tương Sinh / Hỗ Trợ | Cơ Chế Giảm Sốc Kỵ Hệ Chung |
| :--- | :--- | :--- | :--- | :--- |
| **Kim** | Mộc ($+18\%$ cơ bản) | Hỏa ($+15\% \text{ đến } +18\%$) | Thổ (nhận buff), Thủy (buff đội) | Kháng hiệu ứng / Phản sát thương cận chiến |
| **Mộc** | Thổ ($+18\% \text{ đến } +20\%$) | Kim ($+16\%$) | Hỏa (nhận buff) | Né tránh, suy yếu đòn đánh, DOT tích tầng |
| **Thủy** | Hỏa ($+18\%$) | Thổ ($+15\%$) | Mộc (buff đội), Kim (nhận buff) | Giải trừ, lá chắn, xuyên kháng & khống chế |
| **Hỏa** | Kim ($+20\%$) | Thủy ($+18\%$) | Thổ (buff đội), Mộc (nhận buff) | Bạo kích cao, đốt giáp, hút Nộ/Máu |
| **Thổ** | Thủy ($+14\% \text{ đến } +18\%$) | Mộc ($+15\%$) | Kim (buff đội), Hỏa (nhận buff) | Khiên hấp thụ, trừ sát thương vào Nội lực |

## 2. Bảng Tổng Hợp 10 Môn Phái

| Phái | Hệ | Vai Trò Chính | Chủ Động / Bị Động | Dải Hồi Chiêu (s) | Tiêu Hao NL | Sát Thương Cao Nhất (Ulti/Burst) | Điểm Mạnh Kỵ Hệ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Thiếu Lâm** | Kim | Cận chiến / Đỡ đòn | 7 / 3 | $4 - 60$ | $25 - 80$ | $190\%$ (Vô Tướng Trảm) | Cứng cáp trước Mộc, phản cận chiến |
| **Thiên Vương** | Kim | Cận chiến / Đột phá | 7 / 3 | $5 - 45$ | $25 - 85$ | $260\%$ (Thương Phá Cửu Tiêu) | Phá giáp, kháng làm chậm khi gặp Hỏa |
| **Đường Môn** | Mộc | Tầm xa / Bẫy & Độc | 7 / 3 | $3 - 28$ | $20 - 75$ | $280\%$ (Bạo Vũ Lê Hoa) | Cấu rỉa Thổ, cơ động thoát áp sát Kim |
| **Ngũ Độc** | Mộc | Tầm xa / Chú thuật | 7 / 3 | $4 - 40$ | $25 - 85$ | Nổ cộng dồn Độc | Làm suy yếu đòn đánh, hút buff địch |
| **Nga Mi** | Thủy | Hỗ trợ / Kiểm soát | 7 / 3 | $6 - 28$ | $30 - 70$ | $185\%$ (Mộng Điệp Cuồng Hoa) | Dập Thiêu đốt Hỏa, hồi phục & giải hiệu ứng |
| **Đoàn Thị** | Thủy | Tầm xa / Xuyên phá | 7 / 3 | $4 - 30$ | $30 - 75$ | $270\%$ (Càn Khôn Nhất Khí) | Xuyên kháng Hỏa, khóa hồi máu |
| **Thiên Nhẫn** | Hỏa | Cận chiến / Sát thủ | 7 / 3 | $6 - 45$ | $30 - 85$ | $265\%$ (Hắc Ám Phệ Hồn) | Dồn bạo kích & xuyên giáp lên Kim |
| **Cái Bang** | Hỏa | Cận chiến / Bền bỉ | 7 / 3 | $7 - 48$ | $35 - 90$ | $290\%$ (Cửu Long Quy Nhất) | Giảm sát thương theo số địch, đốt giáp |
| **Côn Lôn** | Thổ | Tầm xa / Khống chế | 7 / 3 | $5 - 44$ | $30 - 85$ | $275\%$ (Lôi Động Cửu Thiên) | Khống chế diện rộng, phản đòn Thủy |
| **Võ Đang** | Thổ | Hỗn hợp / Phản chế | 7 / 3 | $5 - 42$ | $0 - 85$ | $285\%$ (Kiếm Khí Tung Hoành) | Chuyển sát thương sang Nội lực, giảm DOT |

## 3. Công Thức Tính Sát Thương Kỵ Hệ Đề Xuất

- **Sát thương cơ bản:**
  $$D_{\text{base}} = A \cdot m \cdot \left(1 - \frac{R}{R + K}\right)$$
  trong đó $A$ là Công kích, $m$ là hệ số kỹ năng, $R$ là Kháng/Phòng thủ hệ tương ứng, và $K$ là hằng số cân bằng.
- **Hệ số Ngũ Hành:**
  $$E_{\text{elem}} = 1 + \delta_{\text{khắc}} - \delta_{\text{bị khắc}} + \delta_{\text{bị động}}$$
- **Trần kỵ hệ (chống 1-shot mất cân bằng):**
  $$D_{\text{final}} = D_{\text{base}} \cdot \operatorname{clamp}(E_{\text{elem}}, 0.65, 1.45)$$

## 4. Ghi Chú Cân Bằng Nhanh

- **Độ lệch tiềm ẩn:** *Cái Bang* ($290\%$) và *Võ Đang* ($285\%$) có trần sát thương dồn cao nhất nhưng đi kèm hồi chiêu dài hoặc yêu cầu điều kiện vị trí/nội lực.
- **Tài nguyên:** *Võ Đang* có kỹ năng tiêu hao $0$ Nội lực (*Tọa Vong Vô Ngã*), cần kiểm soát chặt thời gian hồi chiêu trong PvP 1v1 để không lấn át *Thiếu Lâm*.
- **Khống chế:** Các phái tầm xa/kiểm soát (*Nga Mi*, *Côn Lôn*, *Đường Môn*) nên giữ mức cộng dồn khống chế cứng dưới $2.5\text{s}$ nếu thiếu hiệu ứng giảm kháng.