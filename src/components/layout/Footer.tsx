import Link from "next/link";
import { site, disclaimer, services, welcome } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";

const link = "inline-block py-1.5 [overflow-wrap:anywhere] hover:text-red";

export function Footer() {
  return (
    <footer>
      <section className="bg-brand text-white">
        <div className="shell grid gap-8 py-16 md:py-22 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16">
          <h2 className="title-lg">{welcome.cta.title}</h2>
          <div>
            <p className="text-lg leading-relaxed">{welcome.cta.text}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={whatsappLink("Hola, quiero saber cómo volver a tener vida crediticia.")} target="_blank" rel="noopener noreferrer" className="btn btn-white">
                Chatea con nosotros
              </a>
              <a href={site.phoneHref} className="py-2 font-bold underline-offset-4 hover:underline">
                {site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="shell pb-24 pt-14 md:pb-10 md:pt-18">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.2fr_1fr_1.3fr_1.4fr]">
          <div className="max-lg:col-span-2">
            <Logo className="h-[72px] md:h-[84px]" />
          </div>
          <nav aria-label="Pie de página">
            <p className="mb-2 font-bold">Navegación</p>
            <ul className="text-muted">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={link}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mb-2 font-bold">Servicios</p>
            <ul className="text-muted">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicios#${s.slug}`} className={link}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="max-lg:col-span-2">
            <p className="mb-2 font-bold">Contacto</p>
            <ul className="text-muted">
              <li className="py-1.5">{site.address.city}, {site.address.country}</li>
              <li><a href={site.phoneHref} className={link}>{site.phone}</a></li>
              <li><a href={`mailto:${site.emails.info}`} className={link}>{site.emails.info}</a></li>
              <li><a href={`mailto:${site.emails.service}`} className={link}>{site.emails.service}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6 text-sm leading-relaxed text-muted">
          <p className="max-w-4xl">{disclaimer}</p>
          <div className="mt-4 flex flex-col justify-between gap-x-8 gap-y-2 md:flex-row">
            <p>© {new Date().getFullYear()} {site.legalName} Todos los derechos reservados.</p>
            <div className="flex flex-wrap gap-x-6">
              <Link href="/privacidad" className={link}>Privacidad y cookies</Link>
              <a href={`mailto:${site.emails.legal}`} className={link}>Notificaciones judiciales</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
