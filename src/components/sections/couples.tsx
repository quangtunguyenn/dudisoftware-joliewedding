"use client";
import { useEffect, useRef, useState } from "react";
import { couples, moreStoriesUrl } from "@/config/content";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SplitHeading } from "@/components/ui/split-heading";
import { usePinnedSteps } from "@/hooks/use-pinned-steps";
import { cn } from "@/lib/utils";

export function Couples() {
  const root = useRef<HTMLElement>(null);
  const [c, setC] = useState(0);
  const [p, setP] = useState(0);
  const [x0, setX0] = useState(0);
  const n = couples.length;
  const total = n + 1;               // + 1 bước cuối: lời mời viết câu chuyện tiếp theo
  const cta = c === n;
  const couple = couples[Math.min(c, n - 1)];

  const setCase = (i: number) => { setC(i); setP(0); };
  const goTo = usePinnedSteps(root, total, setCase, 60);
  const choose = (i: number) => { if (!goTo(i)) setCase(i); };

  // ảnh lớn tự đổi trong album của cặp đang xem
  useEffect(() => {
    if (cta) return;
    const t = setInterval(() => setP((v) => (v + 1) % couple.photos.length), 3400);
    return () => clearInterval(t);
  }, [c, cta, couple.photos.length]);

  return (
    <section ref={root} id="cap-doi" className="bg-cream py-24 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-8">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <Reveal className="text-center">
          <p className="eyebrow">Feedback từ cặp đôi</p>
          <SplitHeading className="mt-4 lg:!text-[clamp(2.2rem,3.8vw,3.4rem)]" parts={[{ t: "Những câu chuyện " }, { t: "đã kể", em: true }]} />
        </Reveal>

        <div
          className="mt-10 md:mt-8"
          onTouchStart={(e) => setX0(e.touches[0].clientX)}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) setCase((c + (d < 0 ? 1 : -1) + total) % total); }}
        >
          {cta ? (
            <div key="cta" className="flex animate-[fadeUp_.9s_cubic-bezier(.16,1,.3,1)_both] flex-col items-center text-center">
              <p className="eyebrow">Câu chuyện tiếp theo</p>
              <h3 className="mt-3 text-[clamp(2.4rem,4.6vw,4rem)] font-medium">Viết nên câu chuyện <em className="italic text-brown">của bạn</em></h3>
              <p className="mt-4 max-w-xl text-[17px]">Mỗi cặp đôi là một câu chuyện riêng. Hãy để Jolie lắng nghe và cùng bạn kể câu chuyện ấy thật đẹp.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href="#lien-he" className="btn btn-solid">Đặt lịch tư vấn</a>
                <a href={moreStoriesUrl} target="_blank" rel="noopener noreferrer" className="btn">Xem thêm nhiều câu chuyện khác</a>
              </div>
              <div className="mt-8 aspect-[3147/837] w-full max-w-[1100px] overflow-hidden">
                <div className="h-full w-full animate-[kenburns_9s_ease-out_both]"><Photo img={{ src: "/images/cau-chuyen-cua-ban-strip.jpg", alt: "Những bộ ảnh cưới của Jolie Wedding Studio", tone: 0 }} sizes="(min-width:1100px) 1100px, 100vw" /></div>
              </div>
            </div>
          ) : (
          <div className="grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
            <div className="order-2 md:order-1" aria-live="polite">
              <span className="font-display text-7xl leading-none text-gold/40" aria-hidden>“</span>
              <blockquote key={c} className="-mt-5 animate-[fadeUp_.9s_cubic-bezier(.16,1,.3,1)_both] font-display text-[1.55rem] italic leading-snug text-ink md:text-[1.75rem]">
                {couple.quote}
              </blockquote>
              <p key={`m${c}`} className="mt-6 animate-[fadeUp_.9s_.15s_cubic-bezier(.16,1,.3,1)_both]">
                <span className="block font-display text-3xl text-ink">{couple.name}</span>
                <span className="mt-1 block text-[11.5px] font-medium uppercase tracking-[0.2em] text-gold">{couple.concept}</span>
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="#lien-he" className="btn btn-solid">Chụp concept này</a>
                <a href={moreStoriesUrl} target="_blank" rel="noopener noreferrer" className="btn">Xem thêm nhiều câu chuyện khác</a>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="flex flex-col gap-3 sm:flex-row md:gap-4 lg:justify-center">
                <div className="frame relative aspect-[4/5] w-full overflow-hidden bg-beige sm:min-w-0 sm:flex-1 lg:h-[56vh] lg:max-h-[560px] lg:w-auto lg:flex-none lg:aspect-[4/5]">
                  {couple.photos.map((src, i) => (
                    <div key={`${c}-${src}`} className={cn("absolute inset-0 transition-all duration-[1400ms] ease-[cubic-bezier(.65,0,.35,1)]", i === p ? "opacity-100 [clip-path:inset(0)]" : "opacity-0 [clip-path:inset(0_0_0_100%)]")}>
                      <div className={cn("h-full w-full", i === p && "animate-[kenburns_7s_ease-out_both]")}>
                        <Photo img={{ src, alt: `${couple.name} – ảnh ${i + 1}`, tone: 0 }} sizes="(min-width:768px) 32vw, 90vw" />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-3 sm:w-[26%] sm:shrink-0 sm:grid-cols-1 sm:grid-rows-3 lg:w-[clamp(120px,11vw,160px)] lg:flex-none md:gap-4" aria-label="Ảnh khác của cặp đôi">
                  {[1, 2, 3].map((k) => {
                    const idx = (p + k) % couple.photos.length;
                    return (
                      <button key={`${c}-${idx}`} onClick={() => setP(idx)} aria-label={`Xem ảnh ${idx + 1}`}
                        className="group relative aspect-[4/5] overflow-hidden bg-beige sm:aspect-auto sm:min-h-0 animate-[thumbIn_.9s_cubic-bezier(.16,1,.3,1)_both]" style={{ animationDelay: `${k * 0.09}s` }}>
                        <div className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-110">
                          <Photo img={{ src: couple.photos[idx], alt: `${couple.name} – ảnh ${idx + 1}`, tone: 0 }} sizes="(max-width:640px) 34vw, 12vw" imgClassName="object-top" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          )}

          <div className="mt-8 flex flex-col items-center gap-3 pt-4">
            <div role="tablist" aria-label="Chọn cặp đôi" className="flex flex-wrap justify-center gap-x-8 gap-y-3">
              {couples.map((x, i) => (
                <button key={x.name} role="tab" aria-selected={i === c} onClick={() => choose(i)}
                  className={cn("relative pb-2 text-[11.5px] font-medium uppercase tracking-[0.2em] transition-colors", i === c ? "text-ink" : "text-ink/45 hover:text-ink")}>
                  {x.name}
                </button>
              ))}
              <button role="tab" aria-selected={cta} onClick={() => choose(n)} className={cn("relative pb-2 text-[11.5px] font-medium uppercase tracking-[0.2em] transition-colors", cta ? "text-ink" : "text-gold/80 hover:text-gold")}>
                Câu chuyện của bạn
              </button>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes kenburns{from{transform:scale(1.02)}to{transform:scale(1.1) translate(-1%,-1%)}}@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}@keyframes thumbIn{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
