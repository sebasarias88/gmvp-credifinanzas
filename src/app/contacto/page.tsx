import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { handshakeContract } from "@/assets/images";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/core/ContactForm";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos o chatea con un asesor de GMVP Credifinanzas. Bogotá, Colombia.",
  alternates: { canonical: "/contacto" },
};

export default function ContactPage() {
  const items = [
    { icon: Phone, label: "Teléfono y WhatsApp", value: site.phone, href: site.phoneHref },
    { icon: Mail, label: "Información", value: site.emails.info, href: `mailto:${site.emails.info}` },
    { icon: Mail, label: "Servicio al cliente", value: site.emails.service, href: `mailto:${site.emails.service}` },
    { icon: Mail, label: "Notificaciones judiciales", value: site.emails.legal, href: `mailto:${site.emails.legal}` },
    { icon: MapPin, label: "Ubicación", value: `${site.address.city}, ${site.address.country}`, href: undefined },
  ];
  return (
    <>
      <PageHero image={handshakeContract} title={["Hablemos de tu caso."]} intro="Cuéntanos tu situación y un asesor te responderá con las mejores alternativas para ti." />
      <section className="shell grid gap-12 pb-18 md:pb-28 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <ul className="border-b border-line lg:self-start">
          {items.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="flex items-center gap-4 border-t border-line py-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-red text-white"><Icon className="h-5 w-5" aria-hidden /></span>
              <span className="min-w-0">
                <span className="block text-[0.95rem] text-muted">{label}</span>
                {href ? (
                  <a href={href} className="block py-0.5 font-bold [overflow-wrap:anywhere] hover:text-red">{value}</a>
                ) : (
                  <span className="block py-0.5 font-bold">{value}</span>
                )}
              </span>
            </li>
          ))}
        </ul>
        <div className="rounded-[20px] bg-mist p-5 sm:p-10">
          <h2 className="title-lg mb-7">Envíanos un mensaje</h2>
          <ContactForm whatsapp={site.whatsapp} />
        </div>
      </section>
    </>
  );
}
