import { siteConfig } from "@/config/site";

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[54] grid grid-cols-2 border-t border-line bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <a href={`tel:${siteConfig.zaloPhone}`} className="py-3.5 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-ink">Gọi ngay</a>
      <a href="#lien-he" className="bg-brown py-3.5 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-cream">Nhận tư vấn</a>
    </div>
  );
}
