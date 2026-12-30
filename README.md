# Cửu Châu Võ Lộ

## Chạy frontend hiện tại

Mở `index.html` bằng static server.

## Chạy backend Go khi đã cài Go

```powershell
go run ./cmd/server
```

Server phục vụ thư mục `web` tại `http://localhost:8080` và có endpoint kiểm tra `GET /api/health`.

## Frontend TypeScript

`web/app.ts` là bản nguồn TypeScript để chuyển sang pipeline Vite khi Node/npm được cài. `web/app.js` hiện là bản runtime không cần build để thử MVP ngay.

## Môi trường dev và deploy test

Xem [DEPLOY-NOTE.md](DEPLOY-NOTE.md). Máy hiện tại chỉ dùng để viết source. Deploy test thực hiện trên `10.100.101.20` bằng tài khoản `git`. Không lưu mật khẩu trong repository.
