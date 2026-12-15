"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { process } from "@/config/content";
import { Reveal } from "@/components/ui/reveal";
import Image from "next/image";
import { SplitHeading } from "@/components/ui/split-heading";

export function Process() {
  const list = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ol = list.current;
    if (!ol) return;
    const ctx = gsap.context(() => {
      // Đường nối vẽ dần theo tiến độ cuộn
      gsap.fromTo(line.current, { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: ol, start: "top 60%", end: "bottom 60%", scrub: 0.6 },
      });
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
        const dot = el.querySelector<HTMLElement>("[data-dot]");
        const num = el.querySelector<HTMLElement>("[data-num]");
        const txt = el.querySelectorAll<HTMLElement>("[data-txt]");
        // Chấm tròn bật sáng + nhịp đập khi tới bước
        ScrollTrigger.create({
          trigger: el, start: "top 60%", once: true,
          onEnter: () => {
            gsap.to(dot, { scale: 1, backgroundColor: "var(--color-gold, #b8924a)", duration: 0.5, ease: "back.out(2.5)" });
            gsap.fromTo(el.querySelector("[data-ring]"), { scale: 1, opacity: 0.6 }, { scale: 3, opacity: 0, duration: 1.2, ease: "power2.out" });
            gsap.fromTo(txt, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out" });
            gsap.fromTo(num, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 1.1, ease: "power3.out" });
          },
        });
        gsap.set(txt, { opacity: 0 });
        gsap.set(num, { opacity: 0 });
      });
    }, ol);
    return () => ctx.revert();
  }, []);

  return (
    <section id="quy-trinh" className="overflow-hidden bg-beige py-24 md:py-32">
      <div className="mx-auto max-w-[1100px] px-6 md:px-10">
        <Reveal className="text-center">
          <p className="eyebrow">Quy trình</p>
          <SplitHeading className="mt-4 md:!text-[clamp(2.2rem,3.8vw,3.4rem)]" parts={[{ t: "Đơn giản trong " }, { t: "4 bước", em: true }]} />
        </Reveal>

        <ol ref={list} className="relative mt-16 md:mt-24">
          <div className="absolute bottom-0 left-[11px] top-0 w-px bg-ink/15 md:left-1/2 md:-translate-x-1/2" aria-hidden>
            <div ref={line} className="h-full origin-top bg-gold" />
          </div>

          {process.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={p.t} data-step className="relative grid gap-6 pb-16 pl-12 last:pb-0 md:grid-cols-2 md:items-center md:gap-24 md:pb-28 md:pl-0">
                <span className="absolute left-0 top-1.5 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2" aria-hidden>
                  <span data-ring className="absolute inset-0 rounded-full border border-gold opacity-0" />
                  <span data-dot className="relative block h-[23px] w-[23px] scale-[.55] rounded-full border-2 border-gold bg-beige" />
                </span>

                <div className={`relative ${flip ? "md:order-2 md:text-left" : "md:text-right"}`}>
                  <span data-num className={`pointer-events-none absolute -top-8 font-display text-[7rem] leading-none text-gold/15 md:-top-14 md:text-[10rem] ${flip ? "left-0" : "right-0 max-md:left-0 max-md:right-auto"}`} aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative">
                    <span data-txt className="eyebrow block">Bước {i + 1}</span>
                    <h3 data-txt className="mt-2 text-3xl md:text-5xl">{p.t}</h3>
                    <p data-txt className={`mt-3 max-w-sm text-[15px] md:text-base ${flip ? "" : "md:ml-auto"}`}>{p.d}</p>
                  </div>
                </div>

                <Reveal type="img" className={`relative overflow-hidden shadow-[0_20px_50px_-20px_rgba(58,46,38,.35)] ${p.h > p.w ? "mx-auto w-full max-w-[340px] md:max-w-[380px]" : "w-full"} ${flip ? "md:order-1" : ""}`}>
                  <Image src={p.img.src!} alt={p.img.alt} width={p.w} height={p.h} sizes="(min-width:768px) 45vw, 85vw" className="h-auto w-full" />
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
