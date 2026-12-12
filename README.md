# VLVT STUDIO — Match Center

Website tổng hợp bảng điểm Free Fire Custom/Scrim, giao diện xanh navy/cyan.

## Deploy
1. Upload toàn bộ thư mục này lên một GitHub repository.
2. Import repository tại Vercel và deploy.
3. Không cần biến môi trường để chạy DEMO. API `/api/query` tự trả 12 đội × 4 game.
4. Mở website, chọn **XEM DEMO 12 ĐỘI · 4 GAME**.

## Local
Cài Node.js, sau đó:
```bash
npm install
npx vercel dev
```
Mở `http://localhost:3000`.

## Dữ liệu thật
Chỉ cấu hình upstream mà bạn được phép sử dụng:
- `GARENA_BASE_URL`: gốc API
- `GARENA_AUTH_HEADER`: header xác thực hợp lệ (nếu cần; giữ bí mật)
- `GARENA_FIND_PATH`: mặc định `/player/find-match`
- `GARENA_DETAIL_PATH`: mặc định `/player/match-detail`
- `DEMO_MODE=1`: ép dùng dữ liệu demo

Các đường dẫn upstream và schema trong proxy là cấu hình mẫu, chưa xác minh là API công khai của Garena. Cần điều chỉnh theo tài liệu/API được cấp quyền. Không đưa mật khẩu, cookie hay token vào frontend hoặc GitHub.

## Schema
`find`: `{data:{matches:[{matchId,startTime}]}}`
`details`: `{data:{results:[{matchId,matchStartTime,match:{ranks:[{teamName,accountNames,playerIds,rank,kill,booyah,score}]}}]}}`

Điểm tổng lấy từ `score`, hoặc `pts` / `points`. DEMO dùng điểm giả lập để kiểm tra giao diện, không phải công thức chính thức.
