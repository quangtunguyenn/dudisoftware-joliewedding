"use client";
import { useEffect } from "react";
import { gsap } from "gsap";

/** Nút `.btn` nhích nhẹ theo con trỏ (chỉ trên thiết bị có chuột). */
export function MagneticInit() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let cur: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const b = (e.target as HTMLElement).closest?.(".btn") as HTMLElement | null;
      if (cur && cur !== b) { gsap.to(cur, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.5)" }); cur = null; }
      if (!b) return;
      cur = b;
      const r = b.getBoundingClientRect();
      gsap.to(b, { x: (e.clientX - (r.left + r.width / 2)) * 0.22, y: (e.clientY - (r.top + r.height / 2)) * 0.3, duration: 0.3, ease: "power2.out" });
    };
    document.addEventListener("pointermove", move);
    return () => document.removeEventListener("pointermove", move);
  }, []);
  return null;
}
