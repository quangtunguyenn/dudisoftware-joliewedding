"use client";
import { useEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Ghim section trên màn hình (desktop) và đổi bước theo hành vi cuộn của người dùng.
 * Trả về `goTo(i)` để cuộn tới một bước khi người dùng bấm chọn.
 * Trên điện thoại: không ghim, người dùng tự chọn.
 */
export function usePinnedSteps(ref: RefObject<HTMLElement | null>, count: number, onStep: (i: number) => void, vhPerStep = 70) {
  const st = useRef<ScrollTrigger | null>(null);
  const cb = useRef(onStep);
  useEffect(() => { cb.current = onStep; });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      let cur = -1;
      st.current = ScrollTrigger.create({
        trigger: el, pin: true, start: "top top", end: () => `+=${Math.round(window.innerHeight * (vhPerStep / 100) * count)}`,
        invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => {
          const i = Math.min(count - 1, Math.floor(s.progress * count));
          if (i !== cur) { cur = i; cb.current(i); }
        },
      });
      const r = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => { cancelAnimationFrame(r); st.current = null; };
    });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => { window.removeEventListener("load", onLoad); mm.revert(); };
  }, [ref, count, vhPerStep]);

  /** Cuộn tới bước i (nếu đang ghim); trả về false nếu không ghim để component tự đổi bước. */
  return (i: number) => {
    const s = st.current;
    if (!s) return false;
    const y = s.start + ((i + 0.5) / count) * (s.end - s.start);
    window.scrollTo({ top: y, behavior: "smooth" });
    return true;
  };
}
