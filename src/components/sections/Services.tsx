import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { services } from "@/content/site";
import { boardroom, handshakeContract, tabletReview } from "@/assets/images";
import { cn } from "@/lib/cn";
import { order } from "@/lib/style";
import { whatsappLink } from "@/lib/whatsapp";

const photos = { asesorias: tabletReview, "negociacion-de-cartera": handshakeContract, "compra-de-cartera": boardroom } as const;

/** Home: three photo columns. */
export function ServiceColumns() {
  return (
    <ul className="grid gap-12 md:grid-cols-3 md:gap-7 lg:gap-9">
      {services.map((s, i) => (
        <li key={s.slug} data-reveal="up" style={order(i)}>
          <Link href={`/servicios#${s.slug}`} className="group block">
            <span className="relative block aspect-[4/3] overflow-hidden rounded-[14px] bg-mist md:aspect-[5/4]">
              <Image src={photos[s.slug]} alt="" fill sizes="(min-width:1240px) 370px, (min-width:768px) 31vw, 92vw" className="object-cover transition-transform duration-700 ease-(--ease-expo) group-hover:scale-105" />
            </span>
            <h3 className="title-md mt-5 transition-colors group-hover:text-red">{s.title}</h3>
            <p className="mt-2 font-bold text-red">{s.kicker}</p>
            <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Services page: one full-width row per service, alternating the photo side. */
export function ServiceRows() {
  return (
    <div className="space-y-18 md:space-y-28">
      {services.map((s, i) => (
        <article key={s.slug} id={s.slug} data-reveal="up" className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
          <div className={cn("relative aspect-[4/3] overflow-hidden rounded-[14px] bg-mist", i % 2 === 1 && "lg:order-2")}>
            <Image src={photos[s.slug]} alt="" fill sizes="(min-width:1240px) 550px, (min-width:1024px) 46vw, 92vw" className="object-cover" />
          </div>
          <div>
            <h2 className="title-lg">{s.title}</h2>
            <p className="mt-4 text-lg font-bold text-red">{s.kicker}</p>
            <p className="mt-3 text-lg leading-relaxed text-muted">{s.text}</p>
            <ul className="mt-6 space-y-3">
              {s.bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 font-semibold">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-red text-white"><Check className="h-4 w-4" strokeWidth={3} aria-hidden /></span>
                  {b}
                </li>
              ))}
            </ul>
            <a href={whatsappLink(`Hola, quiero información sobre ${s.title}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-red mt-8 max-sm:w-full">
              Hablar con un asesor
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
