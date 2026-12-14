"use client";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Hộp chọn tuỳ biến: font, màu và hiệu ứng đồng bộ với trang (thay cho <select> mặc định của trình duyệt). */
export function Select({ name, label, options, placeholder = "Chọn dịch vụ" }: { name: string; label: string; options: string[]; placeholder?: string }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [hi, setHi] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const pick = (o: string) => { setValue(o); setOpen(false); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setHi((h) => Math.min(h + 1, options.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)); }
    else if ((e.key === "Enter" || e.key === " ") && open) { e.preventDefault(); pick(options[hi]); }
  };

  return (
    <div ref={box} className="relative" onKeyDown={onKey}>
      <input type="hidden" name={name} value={value} />
      <button type="button" id={`${id}-btn`} aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`} aria-label={label}
        onClick={() => setOpen((o) => !o)}
        className={cn("flex w-full items-center justify-between gap-4 border-b border-cream/25 py-3 text-left font-sans text-[17px] font-light transition-colors", value ? "text-cream" : "text-cream/60", open && "border-gold")}>
        <span className="min-w-0 truncate">{value || placeholder}</span>
        <svg width="14" height="14" viewBox="0 0 14 14" className={cn("shrink-0 text-gold transition-transform duration-300", open && "rotate-180")} aria-hidden><path d="M2 5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
      </button>
      <ul id={`${id}-list`} role="listbox" aria-labelledby={`${id}-btn`}
        className={cn("absolute left-0 right-0 top-full z-20 mt-2 origin-top border border-cream/15 bg-[#342a23] py-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,.6)] transition-all duration-300", open ? "visible scale-y-100 opacity-100" : "invisible scale-y-90 opacity-0")}>
        {options.map((o, i) => (
          <li key={o} role="option" aria-selected={o === value}
            onMouseEnter={() => setHi(i)} onClick={() => pick(o)}
            className={cn("flex cursor-pointer items-center justify-between px-5 py-3 font-sans text-[16px] font-light transition-colors", i === hi ? "bg-cream/10 text-cream" : "text-cream/85", o === value && "text-gold")}>
            {o}{o === value && <span aria-hidden>✓</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
