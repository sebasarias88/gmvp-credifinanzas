import { policies } from "@/content/site";
import { cn } from "@/lib/cn";
import { order } from "@/lib/style";

const tones = ["border-gold", "border-red-bright", "border-red-deep"];

/** 30 / 60 / 90 day collection policy, from friendly to judicial. */
export function CollectionTimeline() {
  return (
    <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
      {policies.collection.map((p, i) => (
        <li key={p.days} data-reveal="up" style={order(i)} className={cn("border-t-[6px] pt-6", tones[i])}>
          <p className="flex items-baseline gap-3">
            <span className="text-7xl font-extrabold leading-none tracking-[-0.05em] md:text-8xl">{p.days}</span>
            <span className="font-semibold text-muted">días calendario</span>
          </p>
          <h3 className="title-md mt-6">{p.title}</h3>
          <p className="mt-2 text-lg leading-relaxed text-muted">{p.text}</p>
        </li>
      ))}
    </ol>
  );
}
