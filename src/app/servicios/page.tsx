import type { Metadata } from "next";
import { officeMeeting } from "@/assets/images";
import { CreditQuiz } from "@/components/sections/CreditQuiz";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceRows } from "@/components/sections/Services";
import { Steps } from "@/components/sections/Steps";

export const metadata: Metadata = {
  title: "Productos y servicios",
  description:
    "Asesorías financieras para reportados en CIFIN-TransUnion y DataCrédito-Experian, negociación de cartera en mora y compra de cartera castigada.",
  alternates: { canonical: "/servicios" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image={officeMeeting}
        position="35% 80%"
        title={["Asesorías para personas naturales y jurídicas."]}
        intro="Reportes en CIFIN (TransUnion) y DataCrédito (Experian), mejora de puntaje, negociación de cartera en mora y compra de cartera castigada."
      />
      <section className="shell pb-18 pt-6 md:pb-28 md:pt-10">
        <ServiceRows />
      </section>
      <section className="bg-mist">
        <div className="shell section">
          <h2 className="title-lg mb-10 md:mb-14">Del reporte al buen historial</h2>
          <Steps />
        </div>
      </section>
      <section className="shell section">
        <h2 className="title-lg mb-8 md:mb-10">¿No sabes por dónde empezar?</h2>
        <CreditQuiz />
      </section>
    </>
  );
}
