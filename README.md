# Smart Home Backend (Node.js + Express + Prisma)

Phủ use case: Authentication, Users/Rooms/Devices management (ADMIN), Devices interaction (USER).

## Tech
- Node.js (Express), Prisma ORM (SQLite dev), JWT Auth (role-based), Zod validation, bcrypt.
- Có seed admin: `admin@local` / `admin123`.

## Run
```bash
npm install
npm run prisma:generate
npm run prisma:migrate
npm run seed
npm run dev
``` 
API chạy tại `http://localhost:3000`.

## Auth
- `POST /auth/signup` body `{email, password, fullName}`
- `POST /auth/login` body `{email, password}` → `{ token }`
- Dùng `Authorization: Bearer <token>` cho các API còn lại.

## ADMIN
- `GET /admin/users`
- `POST /admin/users` `{email, fullName, password, role?}`
- `PATCH /admin/users/:id` `{fullName?, role?}`
- `DELETE /admin/users/:id`
- `POST /admin/users/:id/assign/:deviceId` | `DELETE /admin/users/:id/assign/:deviceId`

- `GET /admin/rooms`
- `POST /admin/rooms` `{name, homeId}`
- `PATCH /admin/rooms/:id` `{name?}`
- `DELETE /admin/rooms/:id`

- `GET /admin/devices`
- `POST /admin/devices` `{name, type, model?, homeId, roomId?}`
- `PATCH /admin/devices/:id` `{name?, type?, model?, fwVersion?}`
- `DELETE /admin/devices/:id`
- `POST /admin/devices/:id/move` `{roomId|null}`
- `POST /admin/devices/:id/interact` `{status?, indicator?}`

## USER
- `GET /user/home` → danh sách thiết bị đã được gán cho user (mặc định homepage).
- `POST /user/devices/:id/interact` `{status?, indicator?}` (giới hạn theo loại thiết bị: ac 16..30, light 0..100).

## Notes
- Mô hình dữ liệu gồm: User, Home, Room, Device, Assignment, Telemetry, Rule (để mở rộng).
- Đây là bản MVP không có MQTT/real-time; có thể nối MQTT ở layer khác để đồng bộ DB ↔ Device.
- Đổi `JWT_SECRET` trong `.env` trước khi deploy.
