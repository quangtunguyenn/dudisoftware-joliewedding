import { cn } from "@/lib/utils";

/** Logo dạng chữ: JOLIE (lớn) và WEDDING STUDIO (nhỏ), font Cinzel màu vàng đồng. */
export function Wordmark({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "xl" }) {
  const big = size === "xl";
  return (
    <span data-wordmark className={cn("inline-flex flex-col items-center font-[family-name:var(--font-brand)] leading-none text-gold", className)} aria-label="Jolie Wedding Studio">
      <span className={cn("font-medium uppercase", big ? "text-[clamp(3.6rem,13vw,11rem)] tracking-[0.16em] pl-[0.16em]" : size === "sm" ? "text-[1.7rem] tracking-[0.2em] pl-[0.2em]" : "text-4xl tracking-[0.2em] pl-[0.2em]")}>Jolie</span>
      <span className={cn("font-semibold uppercase", big ? "mt-5 text-[clamp(.95rem,2vw,1.45rem)] tracking-[0.38em] pl-[0.38em]" : "mt-2 text-[10.5px] tracking-[0.3em] pl-[0.3em]")}>Wedding Studio</span>
    </span>
  );
}
