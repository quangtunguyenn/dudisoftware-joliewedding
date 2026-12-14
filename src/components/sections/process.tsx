import { process } from "@/config/content";
import { Reveal } from "@/components/ui/reveal";
import { SplitHeading } from "@/components/ui/split-heading";

export function Process() {
  return (
    <section id="quy-trinh" className="bg-beige py-24 md:py-32">
      <div className="mx-auto max-w-[1100px] px-6 md:px-10">
        <Reveal className="text-center">
          <p className="eyebrow">Quy trình</p>
          <SplitHeading className="mt-4 md:!text-[clamp(2.2rem,3.8vw,3.4rem)]" parts={[{ t: "Đơn giản trong " }, { t: "4 bước", em: true }]} />
        </Reveal>
        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {process.map((p, i) => (
            <Reveal as="li" key={p.t} delay={i * 0.1} className="relative">
              <span className="font-display text-2xl text-gold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-1 text-3xl">{p.t}</h3>
              <p className="mt-2 text-[15px]">{p.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
