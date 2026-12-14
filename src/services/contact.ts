import { apiFetch } from "./api-client";
import type { ContactRequest } from "@/types/contact";

// Backend chưa có: hàm này sẵn sàng nối với POST /api/contact sau này.
export function submitContact(data: ContactRequest) {
  return apiFetch<{ ok: true }>("/contact", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
