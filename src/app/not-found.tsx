import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-semibold">404 – Không tìm thấy trang</h1>
      <Link href="/" className="underline">Về trang chủ</Link>
    </div>
  );
}
