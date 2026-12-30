# Quy Tắc Tăng Tiến Thuộc Tính Kỹ Năng (Cấp 1 – Cấp 20)

Mọi kỹ năng (chủ động và bị động) của 10 môn phái đều áp dụng công thức nội suy tuyến tính có bậc mốc (Cấp 1, 5, 10, 15, 20) để dễ cân bằng PvE/PvP.

## 1. Công Thức Chuẩn
- **Hệ số sát thương / hiệu ứng chính ($S_L$):**
  $$S_L = S_1 + (L - 1) \cdot \Delta S$$
- **Tiêu hao Nội lực ($C_L$):**
  $$C_L = \operatorname{round}\left(C_1 \cdot (1 + 0.035 \cdot (L - 1))\right)$$
- **Thời gian hồi chiêu ($CD_L$):** Giảm nhẹ theo bậc ở Cấp 10 ($-5\%$) và Cấp 20 ($-10\%$) đối với kỹ năng chủ động có $CD \ge 10\text{s}$; các kỹ năng ngắn ($< 10\text{s}$) giữ ổn định để bảo toàn nhịp chiêu.
- **Mốc đột phá:**
  - **Lv.5:** Mở rộng bán kính/số mục tiêu hoặc tăng nhẹ thời gian hiệu ứng.
  - **Lv.10:** Mở khóa mốc kỵ hệ phụ hoặc tăng kháng hiệu ứng.
  - **Lv.15:** Tăng tỉ lệ xuyên giáp/xuyên kháng hoặc hiệu quả cộng dồn.
  - **Lv.20:** Đạt trần sức mạnh (Max), kèm hiệu ứng cộng thêm cố định.

## 2. Quy Ước Trình Bày Trong File Chi Tiết
Mỗi kỹ năng sẽ liệt kê bảng **Lv.1 | Lv.5 | Lv.10 | Lv.15 | Lv.20** (đại diện cho toàn dải 1–20 theo bước nhảy chuẩn) cùng thuộc tính biến thiên chính.