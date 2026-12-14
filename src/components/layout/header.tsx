"use client";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/config/content";
import { Wordmark } from "@/components/ui/wordmark";
import { cn } from "@/lib/utils";

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);   // chỉ áp dụng cho giao diện mobile/tablet (< lg)
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 80);
      // Mobile: cuộn xuống thì ẩn thanh nav, cuộn lên thì hiện lại; luôn hiện khi ở đầu trang.
      const dy = y - lastY.current;
      if (y <= 80) setHidden(false);
      else if (dy > 6) setHidden(true);
      else if (dy < -6) setHidden(false);
      if (Math.abs(dy) > 6 || y <= 80) lastY.current = y;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div className="fixed left-0 top-0 z-[70] h-px w-full bg-transparent" style={{ top: "env(safe-area-inset-top)" }}>
        <div className="h-full origin-left bg-gold" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <header className={cn("fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-500 ease-[cubic-bezier(.32,.72,0,1)]", hidden && !open && "max-lg:-translate-y-full", solid && "bg-cream/85 backdrop-blur-md shadow-[0_8px_30px_-18px_rgba(58,46,38,.35)]")}>
        <div className={cn("mx-auto grid max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-4 transition-[padding] duration-500 sm:px-6 md:px-10", solid ? "py-3" : "py-5")}>
          <nav aria-label="Điều hướng chính" className="hidden gap-7 lg:flex">
            {nav.slice(0, 3).map((n) => (
              <a key={n.href} href={n.href} className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink hover:text-gold transition-colors">{n.label}</a>
            ))}
          </nav>
          <button className="group flex items-center gap-2.5 justify-self-start text-[11px] font-medium uppercase tracking-[0.2em] text-ink lg:hidden" onClick={() => setOpen(true)} aria-label="Mở menu" aria-expanded={open}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
              <path d="M4 7h16" />
              <path d="M4 12h11" />
              <path d="M4 17h16" />
            </svg>
            Menu
          </button>
          <a href="#top" aria-label="Jolie Wedding Studio – về đầu trang" className="justify-self-center"><Wordmark size="sm" /></a>
          <div className="flex items-center justify-end gap-7">
            <a href="#cap-doi" className="hidden text-[11px] font-medium uppercase tracking-[0.22em] text-ink hover:text-gold transition-colors lg:block">Cặp đôi</a>
            <a href="#lien-he" className="btn whitespace-nowrap !px-3.5 !py-2 !text-[10px] sm:!px-5 sm:!py-2.5 sm:!text-[10.5px]"><span className="sm:hidden">Đặt lịch</span><span className="hidden sm:inline">Đặt lịch tư vấn</span></a>
          </div>
        </div>
      </header>

      {/* Menu di động: trượt từ trái ra */}
      <div className={cn("fixed inset-0 z-[65] lg:hidden", open ? "visible" : "invisible delay-[600ms]")} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={cn("absolute inset-0 bg-night/55 backdrop-blur-[2px] transition-opacity duration-500 ease-out", open ? "opacity-100" : "opacity-0")} />
        <aside role="dialog" aria-modal="true" aria-label="Menu"
          className={cn("absolute inset-y-0 left-0 flex w-[84%] max-w-[22rem] flex-col bg-cream px-7 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] shadow-[24px_0_60px_-30px_rgba(0,0,0,.5)] transition-transform duration-[650ms] ease-[cubic-bezier(.32,.72,0,1)]", open ? "translate-x-0" : "-translate-x-full")}>
          <div className="flex items-center justify-between">
            <Wordmark size="sm" />
            <button onClick={() => setOpen(false)} aria-label="Đóng menu" className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-brown hover:text-cream">
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
          </div>
          <nav className="mt-12 flex flex-1 flex-col gap-1" aria-label="Menu di động">
            {nav.map((n, i) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}
                style={{ transitionDelay: open ? `${180 + i * 70}ms` : "0ms" }}
                className={cn("py-3 font-display text-[2.1rem] leading-tight text-ink transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] hover:text-gold", open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0")}>
                {n.label}
              </a>
            ))}
          </nav>
          <a href="#lien-he" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="btn btn-solid w-full">Đặt lịch tư vấn</a>
        </aside>
      </div>
    </>
  );
}
