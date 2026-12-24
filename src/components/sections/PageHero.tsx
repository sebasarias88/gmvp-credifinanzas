import type { StaticImageData } from "next/image";
import { order } from "@/lib/style";
import { Dial } from "./Dial";

/** Inner-page hero: headline and intro, plus the gauge photo from tablets up. */
export function PageHero({ title, intro, image, position }: { title: string[]; intro: string; image?: StaticImageData; position?: string }) {
  return (
    <section className="shell grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <h1 className="title-xl rise">
          {title.map((line) => (
            <span key={line} className="block text-balance">{line}</span>
          ))}
        </h1>
        <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl" style={order(1)}>{intro}</p>
      </div>
      {image && <Dial image={image} position={position} sizes="340px" className="hidden w-full max-w-[430px] justify-self-end lg:block" />}
    </section>
  );
}
