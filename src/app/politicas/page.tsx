import type { Metadata } from "next";
import { Scale, ShieldCheck } from "lucide-react";
import { policies } from "@/content/site";
import { boardroom } from "@/assets/images";
import { CollectionTimeline } from "@/components/sections/CollectionTimeline";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Políticas",
  description: "Política de cobranza, manejo de datos personales y gestión de riesgo de GMVP Credifinanzas.",
  alternates: { canonical: "/politicas" },
};

export default function PoliciesPage() {
  const cards = [
    { icon: ShieldCheck, title: "Manejo de datos personales", text: policies.data },
    { icon: Scale, title: "Gestión de riesgo", text: policies.risk },
  ];
  return (
    <>
      <PageHero image={boardroom} position="60% 60%" title={["Reglas claras, confianza total."]} intro={policies.intro} />
      <section className="bg-mist">
        <div className="shell section">
          <h2 className="title-lg mb-10 md:mb-14">Política de cobranza</h2>
          <CollectionTimeline />
        </div>
      </section>
      <section className="shell section grid gap-12 md:grid-cols-2 md:gap-16">
        {cards.map(({ icon: Icon, title, text }) => (
          <div key={title} data-reveal="up">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-red text-white"><Icon className="h-6 w-6" aria-hidden /></span>
            <h2 className="title-md mt-5">{title}</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </section>
    </>
  );
}
