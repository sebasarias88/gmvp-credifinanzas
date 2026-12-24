import type { Metadata } from "next";
import { laptopWork } from "@/assets/images";
import { EducationCards } from "@/components/sections/EducationCards";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Educación financiera",
  description: "Consejos prácticos para cuidar tu historial crediticio, mejorar tu puntaje y conocer tus derechos.",
  alternates: { canonical: "/educacion" },
};

export default function EducationPage() {
  return (
    <>
      <PageHero
        image={laptopWork}
        position="40% 60%"
        title={["Un buen historial se construye."]}
        intro="Consejos prácticos de nuestros asesores para cuidar tu vida crediticia y tomar mejores decisiones."
      />
      <section className="shell pb-18 pt-6 md:pb-28 md:pt-10">
        <EducationCards />
        <p className="mt-12 text-muted">Contenido informativo. Para tu caso particular, agenda una asesoría.</p>
      </section>
    </>
  );
}
