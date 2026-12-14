"use client";
import { useEffect, useRef } from "react";

/** Dải chữ chạy chậm, tăng tốc nhẹ theo tốc độ cuộn trang. */
export function Marquee({ items }: { items: string[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    // Luôn chạy (chậm, không gây chóng mặt); tăng tốc nhẹ theo tốc độ cuộn.
    let x = 0, boost = 0, lastY = window.scrollY, last = performance.now(), raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64); last = now;
      const y = window.scrollY, v = Math.abs(y - lastY); lastY = y;
      boost += (Math.min(v, 60) * 0.08 - boost) * 0.1;
      x -= (0.55 + boost) * (dt / 16.7);
      const w = el.scrollWidth / 4;
      if (w > 0 && -x >= w) x += w;
      el.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const row = (k: string) => items.map((t, i) => (
    <span key={`${k}${i}`} className="flex items-center gap-10 pr-10 md:gap-16 md:pr-16">
      <span className="font-display text-[clamp(2rem,4.5vw,3.75rem)] italic text-ink/85">{t}</span>
      <i className="h-2 w-2 rotate-45 bg-gold" aria-hidden />
    </span>
  ));
  return (
    <div className="overflow-hidden bg-cream py-10" aria-hidden>
      <div ref={track} className="flex w-max whitespace-nowrap will-change-transform">{row("a")}{row("b")}{row("c")}{row("d")}</div>
    </div>
  );
}
