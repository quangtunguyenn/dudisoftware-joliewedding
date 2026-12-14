"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

export type Part = { t: string; em?: boolean };

/** Tiêu đề hiện từng từ, trượt lên trong khung che. */
export function SplitHeading({ parts, className, light }: { parts: Part[]; className?: string; light?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(el.querySelectorAll("[data-w]"), { yPercent: 115 }, {
        yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.07,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <h2 ref={ref} className={cn("text-balance", light && "!text-cream", className)}>
      {parts.map((p, pi) =>
        p.t.split(/(\s+)/).map((w, wi) =>
          /^\s+$/.test(w) || w === "" ? w :
          <span key={`${pi}-${wi}`} className="inline-block overflow-hidden py-[0.1em] -my-[0.1em] align-bottom">
            <span data-w className={cn("inline-block will-change-transform", p.em && (light ? "italic !text-gold" : "italic text-brown"))}>{w}</span>
          </span>
        )
      )}
    </h2>
  );
}
