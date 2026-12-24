import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CreditQuiz } from "@/components/sections/CreditQuiz";
import { Dial } from "@/components/sections/Dial";
import { EducationCards } from "@/components/sections/EducationCards";
import { ReportCard } from "@/components/sections/ReportCard";
import { ScoreChart } from "@/components/sections/ScoreChart";
import { ServiceColumns } from "@/components/sections/Services";
import { Steps } from "@/components/sections/Steps";
import { Ticker } from "@/components/sections/Ticker";
import { advisoryMeeting, officeMeeting } from "@/assets/images";
import { about, hero, services, story, welcome } from "@/content/site";
import { order } from "@/lib/style";
import { whatsappLink } from "@/lib/whatsapp";

const more = "group inline-flex items-center gap-2 py-2 font-bold text-red underline-offset-4 hover:underline";

export default function HomePage() {
  const facts = [
    { value: `${new Date().getFullYear() - story.year}+`, label: "años asesorando" },
    { value: services.length, label: "líneas de servicio" },
    { value: 1266, label: "Ley de Habeas Data" },
  ];

  return (
    <>
      <section className="shell grid items-center gap-9 pb-10 pt-9 md:pt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:pb-14">
        <div>
          <h1 className="title-xl rise">
            <span className="block text-balance">{hero.title.join(" ")}</span>
            <span className="block text-balance">{hero.accent}</span>
          </h1>
          <p className="rise mt-6 max-w-lg text-lg leading-relaxed text-muted lg:text-xl" style={order(1)}>{hero.intro}</p>
          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={order(2)}>
            <a href="#diagnostico" className="btn btn-red">Haz tu diagnóstico</a>
            <a href={whatsappLink("Hola, quiero hablar con un asesor.")} target="_blank" rel="noopener noreferrer" className="btn btn-line">Hablar con un asesor</a>
          </div>
          <ul className="rise mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-semibold" style={order(3)}>
            {["CIFIN-TransUnion", "DataCrédito-Experian", "Ley de Habeas Data"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-red" strokeWidth={3.5} aria-hidden /> {t}</li>
            ))}
          </ul>
        </div>
        <Dial image={advisoryMeeting} alt="Asesor revisando un caso con una clienta" position="38% 50%" sizes="(min-width:1024px) 400px, 260px" priority className="w-full max-w-[330px] justify-self-center lg:max-w-[510px] lg:justify-self-end" />
      </section>

      <div className="shell pb-14 md:pb-20">
        <CreditQuiz />
      </div>

      <Ticker />

      <section className="shell section">
        <div className="mb-10 flex flex-col gap-x-10 gap-y-3 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="title-lg">Soluciones para cada etapa de tu historial</h2>
          <Link href="/servicios" className={more}>Ver todos los servicios <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden /></Link>
        </div>
        <ServiceColumns />
      </section>

      <section className="bg-mist">
        <div className="shell section">
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <h2 className="title-lg">{story.title}</h2>
            <p className="text-lg leading-relaxed text-muted">{story.text}</p>
          </div>
          <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-[1.15fr_1fr]">
            <ReportCard />
            <ScoreChart />
          </div>
        </div>
      </section>

      <section className="shell section">
        <h2 className="title-lg mb-10 md:mb-14">Tres pasos para volver al sistema</h2>
        <Steps />
      </section>

      <section className="shell pb-18 md:pb-28">
        <div className="grid gap-8 rounded-[20px] border-2 border-red p-6 sm:p-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:p-14">
          <div>
            <h2 className="title-lg">{welcome.title.join(" ")}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{welcome.text}</p>
          </div>
          <div className="border-line max-lg:border-t max-lg:pt-8 lg:border-l lg:pl-16">
            <h3 className="title-md text-red">¿Sabías que…?</h3>
            <p className="mt-3 text-xl font-semibold leading-snug tracking-[-0.015em] md:text-2xl">{welcome.didYouKnow}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {welcome.sectors.map((s) => (
                <li key={s} className="rounded-lg bg-mist px-3.5 py-2 font-semibold">Sector {s.toLowerCase()}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="shell section grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div data-reveal="up" className="relative aspect-[4/3] overflow-hidden rounded-[14px] lg:aspect-[6/5]">
            <Image src={officeMeeting} alt="Equipo de asesores en reunión" fill sizes="(min-width:1240px) 550px, (min-width:1024px) 46vw, 92vw" className="object-cover" />
          </div>
          <div>
            <h2 className="title-lg">Asesores financieros y abogados de tu lado</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{about.values[0].text}</p>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[#d9cccb] pt-6">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1.5 text-[0.95rem] leading-snug text-muted">{f.label}</dt>
                  <dd className="text-[2.1rem] font-extrabold leading-none tracking-[-0.04em] text-red md:text-5xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="shell section">
        <div className="mb-10 flex flex-col gap-x-10 gap-y-3 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="title-lg">Cuida tu historial como un experto</h2>
          <Link href="/educacion" className={more}>Ver todos los consejos <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden /></Link>
        </div>
        <EducationCards limit={3} />
      </section>
    </>
  );
}
