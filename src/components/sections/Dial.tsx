import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/cn";

const C = 300;
const R = 272;
const point = (deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(C + R * Math.cos(a)).toFixed(1)} ${(C + R * Math.sin(a)).toFixed(1)}`;
};
const arc = (from: number, to: number) => `M${point(from)}A${R} ${R} 0 ${to - from > 180 ? 1 : 0} 1 ${point(to)}`;
const TRACK = arc(135, 405);
const VALUE = arc(135, 352);

/** Signature element: a round photo framed by a credit-score gauge that fills on load. */
export function Dial({ image, alt = "", className, position = "50% 50%", sizes, priority = false }: { image: StaticImageData; alt?: string; className?: string; position?: string; sizes: string; priority?: boolean }) {
  return (
    <div className={cn("dial relative aspect-square", className)}>
      <svg viewBox="0 0 600 600" fill="none" strokeLinecap="round" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="dial-metal" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#a80812" />
            <stop offset="0.35" stopColor="#f3262f" />
            <stop offset="0.62" stopColor="#dc111b" />
            <stop offset="0.86" stopColor="#f5b301" />
            <stop offset="1" stopColor="#ffd95a" />
          </linearGradient>
        </defs>
        <path d={TRACK} stroke="#f0e8e7" strokeWidth="26" />
        <path d={VALUE} stroke="url(#dial-metal)" strokeWidth="26" pathLength={1} className="draw" />
      </svg>
      <div className="absolute inset-[11.5%] overflow-hidden rounded-full bg-mist">
        <Image src={image} alt={alt} fill sizes={sizes} preload={priority} className="object-cover" style={{ objectPosition: position }} />
      </div>
    </div>
  );
}
