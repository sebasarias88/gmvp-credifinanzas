# GMVP Credifinanzas

Sitio web de **gmvpcredifinanzas.com**, reconstruido desde cero con el contenido del sitio original.

Concepto visual: **blanco con rojo de marca**. El rojo manda, el dorado solo aparece como acento (la meta del medidor y los checks). Tipografía: Albert Sans.

## Lo que incluye

- Portada con el **medidor de puntaje** que se dibuja alrededor de la foto
- **Autodiagnóstico de 3 preguntas** que recomienda un servicio y envía las respuestas por WhatsApp
- **Reporte crediticio** que pasa de tachado a resuelto y **gráfica de puntaje** animada
- Pasos conectados por una línea que se dibuja al llegar a la sección
- Educación financiera y política de cobranza 30/60/90
- Botón de WhatsApp con mensaje contextual

**Páginas:** `/` · `/nuestra-compania` · `/servicios` · `/educacion` · `/politicas` · `/contacto` · `/privacidad`

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS 4** (tokens de diseño en `src/app/globals.css`, bloque `@theme`)
- Animaciones de entrada y gráficas en **CSS puro**, activadas por un solo `IntersectionObserver` (`data-reveal` → `data-in`)
- **Motion** (con `LazyMotion`) solo donde hay interacción: menú, autodiagnóstico y formulario
- Fuente autoalojada con `next/font/local` (un archivo variable de 32 KB)
- `lucide-react` para iconos

## Arrancar

```bash
yarn install
yarn dev        # http://localhost:3000
yarn build && yarn start
yarn lint
```

## Estructura

```
src/
  app/                  rutas (App Router), metadata, sitemap, robots, OG image, api/
  components/
    core/               MotionProvider, RevealObserver, ContactForm, WhatsAppButton
    layout/             Header, Footer, Logo
    sections/           Dial, CreditQuiz, ReportCard, ScoreChart, Steps, Services…
  content/              ⭐ TODOS los textos y datos del sitio (editar aquí)
  lib/                  utilidades (cn, whatsapp, style, motion-features)
```

## Formulario de contacto

`/api/contact` envía el correo con **Resend** si existen estas variables (ver `.env.example`):

```
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=   # opcional, dominio verificado en Resend
```

Si no están configuradas, el formulario abre WhatsApp con el mensaje prellenado (nunca se pierde un contacto).

## Despliegue (Vercel)

1. Sube el repo a GitHub y crea el proyecto en Vercel (framework: Next.js).
2. Agrega las variables de entorno.
3. En *Domains* agrega `gmvpcredifinanzas.com` y `www.gmvpcredifinanzas.com` y apunta los DNS (A `76.76.21.21` / CNAME `cname.vercel-dns.com`).
4. Las URLs viejas de WordPress ya redirigen (301) a las nuevas: ver `next.config.ts`.

## Accesibilidad y rendimiento

- Respeta `prefers-reduced-motion` (todo aparece en su estado final, sin movimiento).
- Enlace “Saltar al contenido”, foco visible, menú y diagnóstico usables con teclado.
- SEO: metadata por página, Open Graph generado, JSON-LD, `sitemap.xml` y `robots.txt`.

## Pendientes con el cliente

- [ ] Logo oficial en SVG/PNG con fondo transparente
- [ ] Dirección exacta de la oficina (hoy solo “Armenia, Quindío”)
- [ ] Enlaces reales de redes sociales (el sitio viejo tenía iconos sin enlace)
- [ ] Revisión legal: el sitio evita prometer “borrar reportes”; habla de asesoría según la Ley de Habeas Data
