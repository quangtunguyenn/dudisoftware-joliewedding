"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { concept } from "@/config/content";
import { Photo } from "@/components/ui/photo";
import { SplitHeading } from "@/components/ui/split-heading";

export function Concept() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const tr = track.current!, sec = root.current!;
      const dist = () => tr.scrollWidth - window.innerWidth;
      const tween = gsap.to(tr, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: sec, pin: true, scrub: 0.8, start: "top top", end: () => `+=${dist()}`, invalidateOnRefresh: true,
          onUpdate: (s) => { if (bar.current) bar.current.style.transform = `scaleX(${s.progress})`; } },
      });
      gsap.utils.toArray<HTMLElement>("[data-par]").forEach((el) => {
        gsap.fromTo(el, { xPercent: -9 }, { xPercent: 9, ease: "none",
          scrollTrigger: { trigger: el.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="concept-moi" className="relative overflow-hidden bg-night text-cream/80 md:h-svh">
      <div ref={track} className="flex gap-6 max-md:flex-col max-md:px-6 max-md:py-20 md:h-full md:w-max md:items-center md:gap-14 md:px-[8vw] md:py-0">
        <div className="md:w-[34vw] md:shrink-0">
          <p className="eyebrow">{concept.tagline}</p>
          <SplitHeading light className="mt-5 !text-[clamp(3rem,7vw,6.5rem)]" parts={[{ t: "Celestial " }, { t: "Touch", em: true }]} />
          <p className="mt-6 max-w-sm text-[17px]">{concept.text}</p>
          <a href="#lien-he" className="btn btn-light mt-8">Đặt lịch concept này</a>
        </div>
        <div className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:contents">
        {concept.photos.map((src, i) => (
          <div key={src} className={`relative shrink-0 overflow-hidden max-md:min-w-[72vw] max-md:snap-center md:h-[72vh] ${i % 2 ? "md:mt-[8vh]" : "md:-mt-[6vh]"} aspect-[4/5] md:aspect-[2/3]`}>
            <div data-par className="h-full w-[122%] -ml-[11%]"><Photo img={{ src, alt: `Concept Celestial Touch – ảnh ${i + 1}`, tone: 0 }} sizes="(min-width:768px) 32vw, 80vw" /></div>
          </div>
        ))}
        </div>
        <div className="shrink-0 max-md:hidden md:w-[8vw]" aria-hidden />
      </div>
      <div className="pointer-events-none absolute inset-x-[8vw] bottom-10 hidden h-px bg-cream/20 md:block" aria-hidden>
        <div ref={bar} className="h-full origin-left scale-x-0 bg-gold" />
      </div>
    </section>
  );
}
