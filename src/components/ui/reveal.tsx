"use client";
import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

/** Hiện dần khi cuộn. type="up": trượt lên + mờ dần; type="img": mở khung ảnh từ dưới lên. */
export function Reveal({ children, as, type = "up", delay = 0, className }: {
  children: ReactNode; as?: ElementType; type?: "up" | "img"; delay?: number; className?: string;
}) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (type === "img") {
        const inner = el.firstElementChild as HTMLElement | null;
        gsap.set(el, { clipPath: "inset(100% 0 0 0)" });
        if (inner) gsap.set(inner, { scale: 1.15 });
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true }, delay });
        tl.to(el, { clipPath: "inset(0% 0 0 0)", duration: 1.3, ease: "power3.inOut" });
        if (inner) tl.to(inner, { scale: 1, duration: 1.8, ease: "power2.out" }, 0);
      } else {
        gsap.fromTo(el, { y: 36, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1, delay, ease: "power3.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      }
    }, el);
    return () => ctx.revert();
  }, [type, delay]);

  return <Tag ref={ref} className={cn(className)}>{children}</Tag>;
}
