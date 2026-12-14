"use client";
import { useState } from "react";
import { ecosystem } from "@/config/content";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SplitHeading } from "@/components/ui/split-heading";
import { cn } from "@/lib/utils";

export function Ecosystem() {
  const [on, setOn] = useState(1);
  return (
    <section id="he-sinh-thai" className="bg-beige py-24 md:py-36">
      <div className="mx-auto max-w-[1300px] px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Hệ sinh thái</p>
          <SplitHeading className="mt-5" parts={[{ t: "Một gia đình " }, { t: "Jolie", em: true }]} />
          <p className="mt-6 text-lg">Từ ngày cưới đến những năm tháng sau này, Jolie đồng hành cùng bạn qua từng chương của gia đình.</p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-4 md:h-[30rem] md:flex-row">
          {ecosystem.items.map((it, i) => {
            const open = on === i;
            return (
              <Reveal key={it.name} delay={i * 0.1} className={cn("relative overflow-hidden bg-night transition-[flex] duration-[900ms] ease-[cubic-bezier(.65,0,.35,1)] max-md:h-80", open ? "md:flex-[3]" : "md:flex-1")}>
                <div role="button" tabIndex={0} aria-pressed={open} aria-label={it.name}
                  onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}
                  className="group absolute inset-0 cursor-pointer text-left">
                  <div className={cn("absolute inset-0 transition-transform duration-[1400ms] ease-out", open ? "scale-105" : "scale-100")}>
                    <Photo img={it.img} sizes="(min-width:768px) 45vw, 100vw" />
                  </div>
                  <div className={cn("absolute inset-0 bg-gradient-to-t from-night/85 via-night/25 to-night/10 transition-opacity duration-700", open ? "opacity-100" : "opacity-90")} />
                  <span className="absolute left-6 top-6 font-display text-xl text-gold">{it.no}</span>
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold">{it.desc}</p>
                    <h3 className={cn("mt-1 font-display font-medium uppercase tracking-[0.14em] !text-cream transition-all duration-700", open ? "text-4xl md:text-5xl" : "text-3xl md:text-2xl md:[writing-mode:horizontal-tb]")}>{it.name}</h3>
                    <div className={cn("grid transition-[grid-template-rows] duration-700", open ? "grid-rows-[1fr]" : "grid-rows-[0fr] max-md:grid-rows-[1fr]")}>
                      <p className="overflow-hidden text-[15px] text-cream/85 max-md:mt-2 md:max-w-sm"><span className="block pt-3">{it.text}</span></p>
                    </div>
                    {"current" in it && it.current && <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-cream/70">Bạn đang xem Jolie Wedding Studio</p>}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
