"use client";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/ui/wordmark";

/** Màn mở đầu ngắn: chỉ hiện một lần mỗi phiên. */
export function Intro() {
  const [phase, setPhase] = useState<"show" | "lift" | "done">("show");

  useEffect(() => {
    if (sessionStorage.getItem("jolie-intro")) {
      const t = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(t);
    }
    sessionStorage.setItem("jolie-intro", "1");
    const a = setTimeout(() => setPhase("lift"), 1300);
    const b = setTimeout(() => setPhase("done"), 2300);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);

  if (phase === "done") return null;
  return (
    <div
      onClick={() => setPhase("done")}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-cream transition-transform duration-1000 ease-[cubic-bezier(.76,0,.24,1)] ${phase === "lift" ? "-translate-y-full" : ""}`}
      aria-hidden
    >
      <div className="animate-[introIn_1.2s_ease-out_both]"><Wordmark size="xl" className="[&>span:first-child]:!text-[clamp(3rem,10vw,7rem)]" /></div>
      <style>{`@keyframes introIn{from{opacity:0;letter-spacing:.6em;filter:blur(6px)}to{opacity:1;letter-spacing:normal;filter:blur(0)}}`}</style>
    </div>
  );
}
