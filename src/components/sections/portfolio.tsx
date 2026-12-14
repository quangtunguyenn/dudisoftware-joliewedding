"use client";
import { useCallback, useEffect, useState } from "react";
import { portfolio } from "@/config/content";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SplitHeading } from "@/components/ui/split-heading";

export function Portfolio() {
  const [open, setOpen] = useState<number | null>(null);
  const [touchX, setTouchX] = useState(0);
  const n = portfolio.length;
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, go]);

  const heights = ["aspect-[4/5]", "aspect-[3/4]", "aspect-[4/5]", "aspect-[3/4]", "aspect-[4/5]", "aspect-[3/4]"];
  return (
    <section id="bo-suu-tap" className="bg-beige py-28 md:py-40">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal className="text-center">
          <p className="eyebrow">Bộ sưu tập</p>
          <SplitHeading className="mt-5" parts={[{ t: "Những khoảnh khắc đã được " }, { t: "lưu giữ", em: true }]} />
        </Reveal>
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8">
          {portfolio.map((p, i) => (
            <Reveal key={p.couple} type="img" delay={(i % 3) * 0.12} className={i % 3 === 1 ? "md:mt-14" : ""}>
              <button onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden text-left" aria-label={`Xem ảnh ${p.couple}`}>
                <div className={`${heights[i]} w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]`}><Photo img={p.img} sizes="(min-width:768px) 33vw, 50vw" /></div>
                <span className="absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-night/70 to-transparent p-5 pt-14 text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span className="block font-display text-2xl">{p.couple}</span>
                  <span className="text-[10.5px] uppercase tracking-[0.22em]">{p.place}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label="Xem ảnh" className="fixed inset-0 z-[90] flex items-center justify-center bg-night/95 p-4"
          onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touchX; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); }}>
          <button className="absolute right-5 top-5 text-[11px] uppercase tracking-[0.22em] text-cream" onClick={() => setOpen(null)}>Đóng ✕</button>
          <button className="absolute left-3 top-1/2 -translate-y-1/2 p-4 text-3xl text-cream" onClick={() => go(-1)} aria-label="Ảnh trước">‹</button>
          <button className="absolute right-3 top-1/2 -translate-y-1/2 p-4 text-3xl text-cream" onClick={() => go(1)} aria-label="Ảnh sau">›</button>
          <figure key={open} className="w-full max-w-[min(90vw,70vh*0.8)] animate-[lbIn_.6s_ease-out_both]">
            <div className="aspect-[4/5] w-full"><Photo img={portfolio[open].img} sizes="90vw" /></div>
            <figcaption className="mt-4 text-center text-cream"><span className="font-display text-2xl">{portfolio[open].couple}</span> · <span className="text-[11px] uppercase tracking-[0.22em]">{portfolio[open].place}</span></figcaption>
          </figure>
          <style>{`@keyframes lbIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}`}</style>
        </div>
      )}
    </section>
  );
}
