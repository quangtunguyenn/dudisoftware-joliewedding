"use client";
import { useRef, useState } from "react";
import { services } from "@/config/content";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SplitHeading } from "@/components/ui/split-heading";
import { usePinnedSteps } from "@/hooks/use-pinned-steps";
import { cn } from "@/lib/utils";

export function Services() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLElement>(null);
  const goTo = usePinnedSteps(root, services.length, setActive, 55);
  const choose = (i: number) => { if (!goTo(i)) setActive(i); };

  return (
    <section ref={root} id="dich-vu" className="relative bg-cream py-24 md:flex md:min-h-svh md:flex-col md:justify-center md:py-10">
      <div className="mx-auto w-full max-w-[1300px] px-6 md:px-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Dịch vụ</p>
          <SplitHeading className="mt-4 md:!text-[clamp(2.2rem,3.8vw,3.4rem)]" parts={[{ t: "Mọi điều cho ngày " }, { t: "trọn vẹn", em: true }, { t: " của bạn" }]} />
        </Reveal>

        {/* Desktop: cuộn chuột để chuyển dịch vụ, ảnh đổi theo */}
        <div className="mt-10 hidden items-center gap-16 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="frame relative mx-auto aspect-[4/5] h-[60vh] max-h-[600px] w-auto justify-self-center">
            {services.map((s, i) => (
              <div key={s.no} className={cn("absolute inset-0 transition-all duration-[900ms] ease-[cubic-bezier(.65,0,.35,1)]", i === active ? "opacity-100 [clip-path:inset(0)]" : "opacity-0 [clip-path:inset(8%_0_0_0)]")}>
                <Photo img={s.img} sizes="40vw" />
              </div>
            ))}
            <span className="absolute -bottom-5 right-6 z-10 bg-cream px-4 py-1 font-display text-5xl text-gold">{services[active].no}</span>
          </div>

          <ul className="border-t border-line" role="list">
            {services.map((s, i) => {
              const open = i === active;
              return (
                <li key={s.no} className="border-b border-line">
                  <button onClick={() => choose(i)} onFocus={() => choose(i)} aria-expanded={open} aria-controls={`svc-${i}`} className="group flex w-full items-baseline gap-6 py-4 text-left">
                    <span className={cn("w-10 font-display text-xl transition-colors", open ? "text-gold" : "text-brown/60")}>{s.no}</span>
                    <span className={cn("font-display text-3xl transition-all duration-500 lg:text-4xl", open ? "translate-x-2 text-ink" : "text-ink/55 group-hover:text-ink")}>{s.title}</span>
                  </button>
                  <div id={`svc-${i}`} className={cn("grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(.65,0,.35,1)]", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden">
                      <div className="pb-6 pl-16">
                        <p className="max-w-lg text-[16px]">{s.text}</p>
                        <ul className="mt-3 space-y-1.5 text-[14.5px]">
                          {s.points.map((p) => <li key={p} className="flex gap-3"><i className="mt-[0.75em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden />{p}</li>)}
                        </ul>
                        <a href="#lien-he" className="mt-4 inline-block text-[11.5px] font-medium uppercase tracking-[0.22em] text-brown underline-offset-8 hover:text-gold hover:underline">Nhận tư vấn</a>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mobile: thẻ xếp dọc */}
        <div className="mt-14 space-y-14 md:hidden">
          {services.map((s) => (
            <Reveal key={s.no}>
              <div className="aspect-[4/3] w-full"><Photo img={s.img} sizes="100vw" /></div>
              <p className="mt-5 font-display text-xl text-gold">{s.no}</p>
              <h3 className="text-4xl">{s.title}</h3>
              <p className="mt-3">{s.text}</p>
              <ul className="mt-4 space-y-2 text-[15px]">
                {s.points.map((p) => <li key={p} className="flex gap-3"><i className="mt-[0.75em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden />{p}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
