# Ghi chú môi trường phát triển và deploy

- Môi trường dev: máy hiện tại, thư mục `C:\Users\Cuong\Desktop\Idle`.
- Không cài thêm Go, Node.js, npm hoặc dịch vụ mới trên máy dev theo yêu cầu.
- Môi trường deploy test: máy chủ `10.100.101.20`.
- Tài khoản deploy: `git`.
- Xác thực deploy phải truyền qua secret hoặc biến môi trường trên máy chủ. Không lưu mật khẩu trong source code, README, log hoặc commit.
- Frontend dùng TypeScript và cần build trên máy chủ deploy hoặc trong pipeline CI có sẵn.
- Backend dùng Go và được chạy bởi máy chủ deploy.
- Quy trình dự kiến: push source → máy chủ kéo source → build frontend → build Go server → chạy service test.

## Biến môi trường deploy

```text
DEPLOY_HOST=10.100.101.20
DEPLOY_USER=git
DEPLOY_PASSWORD=<đặt trực tiếp trên máy chủ hoặc secret manager>
```
