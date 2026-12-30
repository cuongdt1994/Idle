# Kế hoạch game idle Võ Lâm nguyên bản

Mục tiêu là xây dựng một game web responsive idle RPG võ hiệp, tham khảo cấu trúc trải nghiệm của wuxia.saolagames.com nhưng dùng thế giới, dữ liệu, hình ảnh và nhận diện nguyên bản. Người chơi tạo nhân vật, chọn hướng tu luyện, giao hoạt động idle, quay lại nhận kết quả và phát triển nhân vật qua nhiều hệ thống.

## Trong phạm vi

- Web responsive trên máy tính và điện thoại.
- Nhân vật, môn phái, cảnh giới, kỹ năng và trang bị.
- Khu vực luyện công và chiến đấu tự động.
- Tính phần thưởng offline và nhật ký hoạt động.
- Túi đồ, nhiệm vụ ngày, điểm danh và thành tựu.
- Kiến trúc frontend, backend, database và API.
- Lộ trình MVP đến bản chơi thử.

## Ngoài phạm vi giai đoạn đầu

- Sao chép dữ liệu, tài sản, hình ảnh hoặc nhận diện của game tham khảo.
- PvP thời gian thực.
- Giao dịch tiền thật.
- Bang hội và chợ ở phiên bản đầu nếu chúng làm chậm vòng lặp cốt lõi.

## Quyết định đã chốt\n\n- Nền tảng đầu tiên là web responsive.\n- MVP tập trung vào vòng lặp idle cốt lõi gồm tạo nhân vật, chọn môn phái, luyện công, thưởng offline, nhật ký và nâng cấp cơ bản.
- Game dùng nội dung và tài sản nguyên bản.
- Trang tham khảo được dùng để hiểu mô hình trải nghiệm và nhóm tính năng.

## Câu hỏi mở

- MVP nên ưu tiên vòng lặp idle chiến đấu hay bao gồm cả nhiệm vụ, điểm danh và tu luyện ngay từ đầu.
- Phong cách hình ảnh là tranh 2D tĩnh, pixel art hay minh họa kỹ thuật số.
- Mức độ đăng nhập ở MVP là tài khoản giả lập hay tài khoản thật.






## Kiến trúc MVP

- Frontend dùng React, TypeScript và Vite.
- Zustand quản lý nhân vật, hoạt động idle, túi đồ và phần thưởng đang chờ.
- IndexedDB lưu tiến trình cục bộ, nhật ký hoạt động và dữ liệu nội dung.
- CSS Modules hoặc Tailwind CSS dùng cho giao diện responsive.
- Hình ảnh minh họa dùng tài sản 2D nguyên bản ở định dạng WebP hoặc PNG.
- Chưa dùng backend, đăng nhập thật, PvP thời gian thực hoặc WebSocket.

## Cơ chế cốt lõi

- Người chơi tạo một nhân vật và chọn 1 trong 3 môn phái.
- Người chơi chọn 1 trong 3 khu vực luyện công.
- Hoạt động chạy dựa trên thời gian bắt đầu và thời gian xử lý gần nhất.
- Khi quay lại, hệ thống tính thời gian đã trôi qua, tối đa 8 giờ.
- Phần thưởng gồm kinh nghiệm, bạc, nguyên liệu và vật phẩm.
- Người chơi nhận phần thưởng một lần rồi có thể bắt đầu hoạt động mới.
- Nhật ký lưu các hoạt động đã hoàn thành.
- Người chơi dùng tài nguyên để nâng cấp cảnh giới, kỹ năng và trang bị cơ bản.

## Lộ trình triển khai

1. Tạo project React, cấu hình TypeScript, Vite và responsive layout.
2. Xây dựng bộ khung màn hình gồm header, sidebar, thanh điều hướng mobile và trang tổng quan.
3. Tạo dữ liệu nguyên bản cho 3 môn phái, 3 khu vực, địch, vật phẩm và phần thưởng.
4. Xây dựng state Zustand cho nhân vật, hoạt động, túi đồ và nhật ký.
5. Xây dựng bộ máy tính thời gian offline với giới hạn 8 giờ.
6. Tạo luồng bắt đầu, dừng, quay lại và nhận phần thưởng.
7. Lưu và khôi phục tiến trình bằng IndexedDB.
8. Xây dựng trang nhật ký hoạt động và màn hình tổng kết phần thưởng.
9. Thêm nâng cấp cảnh giới, kỹ năng và trang bị cơ bản.
10. Thêm minh họa 2D, trạng thái loading, empty state, lỗi và phản hồi hành động.
11. Kiểm thử trên màn hình điện thoại và desktop.
12. Kiểm thử đóng mở trình duyệt, thời gian offline, nhận phần thưởng nhiều lần và dữ liệu hỏng.

## Tiêu chí hoàn thành

- Người chơi tạo được nhân vật và chọn môn phái.
- Người chơi bắt đầu được hoạt động ở một khu vực.
- Đóng trình duyệt rồi mở lại vẫn tính đúng phần thưởng trong giới hạn 8 giờ.
- Không thể nhận trùng một kết quả hoạt động.
- Có nhật ký hoạt động và màn hình tổng kết rõ ràng.
- Có thể nâng cấp ít nhất một kỹ năng, một cảnh giới và một trang bị.
- Giao diện hoạt động ở chiều rộng từ 360px đến desktop.
- Dữ liệu nguyên bản, không phụ thuộc tài sản của game tham khảo.
