import type { CSSProperties } from "react";
import { steps } from "@/content/site";
import { cn } from "@/lib/cn";

/** Three steps on a red-to-gold rail that draws itself: horizontal on desktop, vertical on phones. */
export function Steps() {
  const last = steps.length - 1;
  return (
    <ol data-reveal className="grid md:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.title} className="relative pb-9 pl-[84px] last:pb-0 md:pb-0 md:pl-0 md:pr-10">
          {i < last && (
            <span
              aria-hidden
              className={cn(
                "rail absolute bottom-0 left-[29px] top-0 w-1.5 [--from-x:1] [--from-y:0] md:bottom-auto md:left-0 md:right-0 md:top-[29px] md:h-1.5 md:w-auto md:[--from-x:0] md:[--from-y:1]",
                i === 0 ? "bg-red-deep md:bg-[linear-gradient(90deg,#b90a14,#f3262f)]" : "bg-[linear-gradient(#f3262f,#f5b301)] md:bg-[linear-gradient(90deg,#f3262f,#f5b301)]",
              )}
              style={{ transitionDelay: `${100 + i * 500}ms` } as CSSProperties}
            />
          )}
          <span className={cn("absolute left-0 top-0 grid h-16 w-16 place-items-center rounded-full border-[6px] bg-white text-[1.7rem] font-extrabold leading-none md:relative", i === last ? "border-gold" : "border-red")}>{i + 1}</span>
          <h3 className="title-md pt-3.5 md:pt-6">{s.title}</h3>
          <p className="mt-2 max-w-sm text-lg leading-relaxed text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
