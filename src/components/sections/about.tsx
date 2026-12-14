"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { about } from "@/config/content";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SplitHeading } from "@/components/ui/split-heading";

export function About() {
  const img = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (img.current) gsap.fromTo(img.current, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: img.current, scrub: true } });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="ve-chung-toi" className="bg-cream py-28 md:py-40">
      <div className="mx-auto grid max-w-[1200px] items-center gap-16 px-6 md:grid-cols-2 md:gap-24 md:px-10">
        <Reveal type="img" className="frame mx-auto aspect-[4/5] w-full max-w-md overflow-hidden md:max-w-none">
          <div ref={img} className="h-[108%] w-full"><Photo img={{ src: "/images/ve-chung-toi-image.jpg", alt: "Cặp đôi tại Jolie", tone: 3 }} sizes="45vw" /></div>
        </Reveal>
        <div>
          <Reveal><p className="eyebrow">Về chúng tôi</p><SplitHeading className="mt-5" parts={[{ t: "Câu chuyện của " }, { t: "Jolie", em: true }]} /></Reveal>
          {about.paragraphs.map((p, i) => <Reveal key={i} delay={0.08 * (i + 1)}><p className="mt-6 text-[17px]">{p}</p></Reveal>)}
          <Reveal delay={0.2} className="mt-10"><a href="#cap-doi" className="btn">Xem cặp đôi của Jolie</a></Reveal>
        </div>
      </div>
    </section>
  );
}
