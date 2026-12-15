import Image from "next/image";
import type { Img } from "@/config/content";
import { cn } from "@/lib/utils";

// Dải màu ấm cho ảnh minh hoạ khi chưa có ảnh thật.
const tones = [
  "linear-gradient(160deg,#e9dccb 0%,#c9b49c 55%,#a98d72 100%)",
  "linear-gradient(200deg,#f3ebe0 0%,#d8c6b0 60%,#b9a089 100%)",
  "linear-gradient(170deg,#dfd3c3 0%,#bfae9a 50%,#8f7a66 100%)",
  "linear-gradient(190deg,#efe5d7 0%,#cdbba3 55%,#9d8670 100%)",
  "linear-gradient(150deg,#e6d9c8 0%,#c3ad94 60%,#94806b 100%)",
  "linear-gradient(180deg,#f1e8dc 0%,#d3c1aa 55%,#aa927a 100%)",
];

export function Photo({ img, className, imgClassName, sizes = "50vw", priority }: { img: Img; className?: string; imgClassName?: string; sizes?: string; priority?: boolean }) {
  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)} role="img" aria-label={img.alt}>
      {img.src ? (
        <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} className={cn("object-cover", imgClassName)} />
      ) : (
        <div className="absolute inset-0" style={{ background: tones[img.tone] }}>
          <div className="absolute inset-0 opacity-60" style={{ background: "radial-gradient(60% 45% at 50% 38%, rgba(255,255,255,.45), transparent 70%)" }} />
        </div>
      )}
    </div>
  );
}
