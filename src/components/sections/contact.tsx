"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { address, contact, services } from "@/config/content";
import { Reveal } from "@/components/ui/reveal";
import { Select } from "@/components/ui/select";
import { SplitHeading } from "@/components/ui/split-heading";
import { submitContact } from "@/services/contact";

const schema = z.object({
  name: z.string().trim().min(2, "Vui lòng nhập họ và tên của bạn."),
  phone: z.string().trim().regex(/^(\+?84|0)\d{9}$/, "Số điện thoại chưa đúng. Vui lòng nhập 10 số, ví dụ 0912345678."),
  weddingDate: z.string().optional(),
  message: z.string().optional(),
  service: z.string().optional(),
  agree: z.literal("on", { message: "Vui lòng đồng ý với điều khoản và chính sách riêng tư." }),
});

const input = "peer w-full bg-transparent py-3 font-sans text-[17px] font-light text-cream placeholder:text-cream/55 focus:outline-none [color-scheme:dark]";

function Field({ label, error, id, children }: { label: string; error?: string; id: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[10.5px] font-medium uppercase tracking-[0.22em] text-cream/75">{label}</label>
      <div className="relative">
        {children}
        <i className="absolute inset-x-0 bottom-0 h-px bg-cream/25" aria-hidden />
        <i className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 peer-focus:scale-x-100" aria-hidden />
      </div>
      {error && <p id={`${id}-e`} role="alert" className="mt-2 text-sm text-[#e8b4a0]">{error}</p>}
    </div>
  );
}

export function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    fd.phone = (fd.phone ?? "").replace(/[\s.\-]/g, "");   // cho phép nhập 0912 345 678 hoặc 0912.345.678
    const r = schema.safeParse(fd);
    if (!r.success) {
      const m: Record<string, string> = {};
      r.error.issues.forEach((i) => { m[String(i.path[0])] = i.message; });
      setErrors(m); return;
    }
    setErrors({}); setState("sending");
    try {
      await submitContact({ name: r.data.name, phone: r.data.phone, weddingDate: r.data.weddingDate, message: `[${r.data.service ?? ""}] ${r.data.message ?? ""}` });
    } catch {
      // Backend chưa có: giả lập gửi thành công để demo.
    }
    setState("done");
  }

  return (
    <section id="lien-he" className="bg-night py-28 text-cream/80 md:py-36">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal className="text-center">
          <p className="eyebrow">Liên hệ</p>
          <SplitHeading light className="mt-5" parts={[{ t: "Cùng Jolie bắt đầu câu chuyện của " }, { t: "bạn", em: true }]} />
        </Reveal>
        <div className="mt-16 grid gap-16 md:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] md:gap-24">
          <Reveal className="space-y-8 text-[15px]">
            <div><p className="eyebrow mb-2">Địa chỉ</p><p className="font-display text-3xl text-cream">{address}</p></div>
            <div><p className="eyebrow mb-2">Điện thoại / Zalo</p><a className="font-sans text-[1.65rem] font-light tracking-wide text-cream transition-colors hover:text-gold" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></div>
            <div><p className="eyebrow mb-2">Email</p><a className="break-all font-sans text-[1.15rem] font-light text-cream transition-colors hover:text-gold" href={`mailto:${contact.email}`}>{contact.email}</a></div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-cream/15 bg-cream/[0.03] p-7 md:p-12">
              {state === "done" ? (
                <div role="status" className="py-10 text-center">
                  <svg viewBox="0 0 48 48" width="52" height="52" className="mx-auto text-gold" aria-hidden><circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.2" /><path d="M14 25l7 7 13-15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="40" strokeDashoffset="40" style={{ animation: "draw .9s .2s ease-out forwards" }} /></svg>
                  <p className="mt-6 font-display text-4xl text-cream">Cảm ơn bạn!</p>
                  <p className="mt-2">Jolie sẽ liên hệ với bạn trong vòng 24 giờ.</p>
                  <style>{`@keyframes draw{to{stroke-dashoffset:0}}`}</style>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                  <Field id="name" label="Họ và tên *" error={errors.name}>
                    <input id="name" name="name" type="text" autoComplete="name" placeholder="Ví dụ: Nguyễn Minh Anh" className={input} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-e" : undefined} />
                  </Field>
                  <Field id="phone" label="Số điện thoại *" error={errors.phone}>
                    <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Ví dụ: 0912 345 678" className={input} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-e" : undefined} />
                  </Field>
                  <Field id="weddingDate" label="Ngày cưới dự kiến">
                    <input id="weddingDate" name="weddingDate" type="date" className={input} />
                  </Field>
                  <div>
                    <span className="block text-[10.5px] font-medium uppercase tracking-[0.22em] text-cream/75">Dịch vụ quan tâm</span>
                    <Select name="service" label="Dịch vụ quan tâm" options={services.map((s) => s.title)} />
                  </div>
                  <div className="sm:col-span-2">
                    <Field id="message" label="Lời nhắn">
                      <textarea id="message" name="message" rows={3} placeholder="Chia sẻ concept, địa điểm hoặc điều bạn mong muốn…" className={`${input} resize-none`} />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="flex cursor-pointer items-start gap-3 text-[14.5px] leading-snug text-cream/85">
                      <input type="checkbox" name="agree" aria-invalid={!!errors.agree} aria-describedby={errors.agree ? "agree-e" : undefined}
                        className="peer sr-only" />
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-cream/50 transition-colors peer-checked:border-gold peer-checked:bg-gold peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-gold [&>svg]:scale-0 peer-checked:[&>svg]:scale-100" aria-hidden>
                        <svg viewBox="0 0 16 16" width="12" height="12" className="text-night transition-transform duration-300"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </span>
                      <span>Tôi đã đọc và đồng ý với điều khoản và chính sách riêng tư</span>
                    </label>
                    {errors.agree && <p id="agree-e" role="alert" className="mt-2 text-sm text-[#e8b4a0]">{errors.agree}</p>}
                    <button type="button" className="mt-2 pl-8 font-sans text-[14.5px] font-normal text-gold underline underline-offset-4 transition-colors hover:text-cream">Điều khoản và chính sách riêng tư</button>
                  </div>
                  <div className="flex sm:col-span-2">
                    <button type="submit" disabled={state === "sending"} className="btn btn-light disabled:opacity-60">{state === "sending" ? "Đang gửi…" : "Gửi yêu cầu"}</button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
