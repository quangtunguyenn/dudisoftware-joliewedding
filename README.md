# Jolie Wedding

Next.js (App Router) + TypeScript + Tailwind CSS.

## Chạy local
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Cấu trúc
```
src/
  app/
    (marketing)/     # trang công khai (route group, có header/footer)
    api/             # Route Handlers – backend nhẹ, /api/health
  components/
    ui/              # button, input... dùng lại
    layout/          # header, footer
    sections/        # các khối của trang (hero, gallery...)
  config/            # cấu hình site (nav, metadata)
  lib/               # env, utils, (sau này: db, auth)
  services/          # gọi API – đổi backend chỉ sửa ở đây
  types/             # kiểu dùng chung
  hooks/
public/              # ảnh, font tĩnh
```

## Tích hợp backend sau này
- Backend nhẹ: thêm Route Handlers trong `src/app/api/*`; DB (Postgres/Drizzle/Prisma) đặt trong `src/lib/db`.
- Backend riêng: đặt `NEXT_PUBLIC_API_BASE_URL` trỏ tới service đó; UI chỉ gọi qua `src/services/*`.
- Thêm khu vực quản trị bằng route group `src/app/(admin)`.

## Deploy lên Vercel
1. Push repo lên GitHub, vào vercel.com → Add New Project → import repo.
2. Nếu repo là monorepo (như `dudisoftware`), đặt **Root Directory** = `Jolie-wedding`.
3. Thêm biến môi trường theo `.env.example`. Framework tự nhận là Next.js, bấm Deploy.
