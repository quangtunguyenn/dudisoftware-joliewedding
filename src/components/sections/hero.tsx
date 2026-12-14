"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { heroImages, heroTagline } from "@/config/content";
import { Photo } from "@/components/ui/photo";
import { Wordmark } from "@/components/ui/wordmark";

const SIZES = ["h-[52vh]", "h-[64vh]", "h-[58vh]", "h-[70vh]", "h-[56vh]", "h-[66vh]"];
const OFFSETS = ["self-start mt-[14vh]", "self-end mb-[8vh]", "self-start mt-[8vh]", "self-end mb-[14vh]", "self-start mt-[18vh]", "self-end mb-[6vh]"];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = strip.current, sec = root.current;
    if (!el || !sec) return;
    const reduce = false; // hiệu ứng luôn bật
    const items = Array.from(el.children) as HTMLElement[];
    const half = items.length / 2;           // dải ảnh được nhân đôi để lặp liền mạch
    let setW = 0, base = 0, mouse = 0, mouseTarget = 0, vel = 0, last = 0;
    let dragging = false, dragX = 0, dragBase = 0;
    const measure = () => { setW = items[half].offsetLeft - items[0].offsetLeft; };
    measure();

    const onMove = (e: PointerEvent) => {
      if (dragging) { base = dragBase - (e.clientX - dragX); return; }
      if (e.pointerType === "mouse") mouseTarget = (e.clientX / window.innerWidth - 0.5) * setW * 0.55;
    };
    const down = (e: PointerEvent) => { if (e.pointerType === "mouse") return; dragging = true; dragX = e.clientX; dragBase = base; };
    const up = () => { dragging = false; };
    sec.addEventListener("pointermove", onMove);
    sec.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("resize", measure);

    const tick = (_t: number, dt: number) => {
      const s = Math.min(dt, 64) / 1000;
      if (!reduce && !dragging) base += 26 * s;               // tự trôi phải → trái
      mouse += (mouseTarget - mouse) * 0.07;                  // làm mượt theo chuột
      let pos = base + mouse;
      pos = ((pos % setW) + setW) % setW;
      vel += ((pos - last) - vel) * 0.1; last = pos;
      const skew = Math.max(-1.5, Math.min(1.5, vel * 0.12));
      gsap.set(el, { x: -pos });
      items.forEach((it, i) => { gsap.set(it.firstElementChild, { skewX: skew, x: -(pos * (((i % half) % 3) - 1) * 0.03) }); });
    };
    if (!reduce) gsap.fromTo(items, { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 1.4, ease: "expo.out", stagger: 0.07, delay: 0.5, clearProps: "opacity,transform" });
    if (!reduce) {
      const wm = sec.querySelector("[data-wordmark]");
      if (wm) gsap.fromTo(wm.children, { y: 50, opacity: 0, filter: "blur(10px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.6, ease: "expo.out", stagger: 0.25, delay: 1, clearProps: "all" });
      gsap.fromTo(sec.querySelectorAll("h1 ~ p, h1 ~ div"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", stagger: 0.15, delay: 1.7, clearProps: "all" });
    }
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      gsap.killTweensOf(items);
      gsap.set(items, { clearProps: "opacity,transform" });
      const w = sec.querySelector("[data-wordmark]"); if (w) { gsap.killTweensOf(w.children); gsap.set(w.children, { clearProps: "all" }); }
      gsap.killTweensOf(sec.querySelectorAll("h1 ~ p, h1 ~ div")); gsap.set(sec.querySelectorAll("h1 ~ p, h1 ~ div"), { clearProps: "all" });
      sec.removeEventListener("pointermove", onMove);
      sec.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const list = [...heroImages, ...heroImages];

  return (
    <section ref={root} id="top" className="relative h-svh min-h-[640px] overflow-hidden bg-cream touch-pan-y" aria-label="Giới thiệu Jolie Wedding Studio">
      <div ref={strip} className="absolute inset-y-0 left-0 flex w-max items-stretch gap-6 pl-6 will-change-transform md:gap-10">
        {list.map((img, i) => (
          <div key={i} className={`relative aspect-[3/4] shrink-0 ${SIZES[(i % heroImages.length) % 6]} ${OFFSETS[(i % heroImages.length) % 6]}`} aria-hidden={i >= heroImages.length}>
            <div className="h-full w-full will-change-transform"><Photo img={img} sizes="30vw" priority={i < 3} /></div>
          </div>
        ))}
      </div>

      {/* tấm phủ giúp tên thương hiệu luôn rõ nét */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(95%_58%_at_50%_50%,rgba(250,247,242,.95),rgba(250,247,242,.8)_60%,rgba(250,247,242,.4)_100%)] md:bg-[radial-gradient(55%_45%_at_50%_50%,rgba(250,247,242,.92),rgba(250,247,242,.55)_60%,transparent_100%)]" />

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <h1 className="sr-only">Jolie Wedding Studio – ảnh cưới và váy cưới tại Bảo Lộc</h1>
        <Wordmark size="xl" />
        <p className="mt-8 max-w-xl font-display text-2xl italic text-ink md:text-3xl">{heroTagline}</p>
        <div className="pointer-events-auto mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#lien-he" className="btn btn-solid">Nhận tư vấn miễn phí</a>
          <a href="#bo-suu-tap" className="btn bg-cream/60">Xem bộ sưu tập</a>
        </div>
      </div>

    </section>
  );
}
