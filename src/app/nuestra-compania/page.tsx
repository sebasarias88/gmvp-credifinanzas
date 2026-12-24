import type { Metadata } from "next";
import Image from "next/image";
import { about, story } from "@/content/site";
import { advisoryMeeting, handshakeContract } from "@/assets/images";
import { PageHero } from "@/components/sections/PageHero";
import { ValuesGrid } from "@/components/sections/ValuesGrid";

export const metadata: Metadata = {
  title: "Nuestra compañía",
  description: "Historia, misión, visión y valores de GMVP Credifinanzas, compañía de asesoramiento financiero desde 2015.",
  alternates: { canonical: "/nuestra-compania" },
};

export default function CompanyPage() {
  return (
    <>
      <PageHero image={advisoryMeeting} position="38% 50%" title={["Asesoría financiera con calidez humana."]} intro={story.text} />

      <section className="bg-mist">
        <div className="shell section grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_2fr]">
          <h2 className="title-lg">Quiénes somos</h2>
          <div className="space-y-6">
            {about.who.map((p) => (
              <p key={p} className="text-[1.45rem] font-semibold leading-snug tracking-[-0.02em] md:text-[2.1rem]">{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="shell section grid gap-5 lg:grid-cols-3">
        <div data-reveal="up" className="bg-brand rounded-[20px] p-7 text-white sm:p-10">
          <h2 className="title-md">Misión</h2>
          <p className="mt-5 text-xl leading-relaxed">{about.mission}</p>
        </div>
        <div data-reveal="up" className="rounded-[20px] border-2 border-red p-7 sm:p-10">
          <h2 className="title-md">Visión</h2>
          <p className="mt-5 text-xl leading-relaxed text-muted">{about.vision}</p>
        </div>
        <div data-reveal="up" className="relative aspect-[4/3] overflow-hidden rounded-[20px] lg:aspect-auto">
          <Image src={handshakeContract} alt="Firma de un acuerdo financiero" fill sizes="(min-width:1024px) 380px, 92vw" className="object-cover" />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell section">
          <div className="mb-12 grid gap-x-16 gap-y-4 md:mb-16 lg:grid-cols-2 lg:items-end">
            <h2 className="title-lg">Valores que nos mueven</h2>
            <p className="text-lg leading-relaxed text-muted">{about.valuesIntro}</p>
          </div>
          <ValuesGrid />
        </div>
      </section>
    </>
  );
}
