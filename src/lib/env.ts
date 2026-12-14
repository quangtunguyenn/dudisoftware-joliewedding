/**
 * Đọc biến môi trường tại một nơi duy nhất.
 * Khi tích hợp backend: thêm DATABASE_URL, API keys... vào đây (xem .env.example).
 */
export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Base URL của backend riêng (nếu tách service). Để trống = dùng route handlers /api. */
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api",
};
