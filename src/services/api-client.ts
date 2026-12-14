import { env } from "@/lib/env";

/**
 * Fetch wrapper dùng chung. Các service (booking, contact...) gọi qua đây,
 * nên đổi từ route handlers nội bộ sang backend riêng chỉ cần đổi NEXT_PUBLIC_API_BASE_URL.
 */
export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${env.apiBaseUrl}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
  return res.json() as Promise<T>;
}
