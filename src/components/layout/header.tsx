"use client";
import { useEffect, useState } from "react";
import { nav } from "@/config/content";
import { Wordmark } from "@/components/ui/wordmark";
import { cn } from "@/lib/utils";

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 80);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div className="fixed left-0 top-0 z-[70] h-px w-full bg-transparent">
        <div className="h-full origin-left bg-gold" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", solid ? "bg-cream/85 py-3 backdrop-blur-md shadow-[0_8px_30px_-18px_rgba(58,46,38,.35)]" : "py-5")}>
        <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-6 md:px-10">
          <nav aria-label="Điều hướng chính" className="hidden gap-7 lg:flex">
            {nav.slice(0, 3).map((n) => (
              <a key={n.href} href={n.href} className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink hover:text-gold transition-colors">{n.label}</a>
            ))}
          </nav>
          <button className="justify-self-start lg:hidden text-[11px] font-medium uppercase tracking-[0.2em] text-ink" onClick={() => setOpen(true)} aria-label="Mở menu">Menu</button>
          <a href="#top" aria-label="Jolie Wedding Studio – về đầu trang" className="justify-self-center"><Wordmark size="sm" /></a>
          <div className="flex items-center justify-end gap-7">
            <a href="#cap-doi" className="hidden text-[11px] font-medium uppercase tracking-[0.22em] text-ink hover:text-gold transition-colors lg:block">Cặp đôi</a>
            <a href="#lien-he" className="btn !py-2.5 !px-5 !text-[10.5px]">Đặt lịch tư vấn</a>
          </div>
        </div>
      </header>

      <div className={cn("fixed inset-0 z-[65] bg-cream transition-transform duration-700 ease-[cubic-bezier(.76,0,.24,1)]", open ? "translate-y-0" : "-translate-y-full")} aria-hidden={!open}>
        <button className="absolute right-6 top-6 text-[11px] font-medium uppercase tracking-[0.2em]" onClick={() => setOpen(false)}>Đóng</button>
        <nav className="flex h-full flex-col items-center justify-center gap-5" aria-label="Menu di động">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="font-display text-5xl text-ink hover:text-gold transition-colors">{n.label}</a>
          ))}
        </nav>
      </div>
    </>
  );
}
