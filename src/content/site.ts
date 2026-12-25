/**
 * All copy for gmvpcredifinanzas.com. Texts come from the original site, lightly polished.
 */

export const site = {
  name: "GMVP Credifinanzas",
  shortName: "Credifinanzas",
  legalName: "GMVP Credifinanzas S.A.S.",
  url: "https://gmvpcredifinanzas.com",
  description:
    "Asesoría financiera para personas naturales y jurídicas: reportes en CIFIN-TransUnion y DataCrédito-Experian, mejora de puntaje, negociación de cartera en mora y compra de cartera castigada. Bogotá, Colombia.",
  phone: "+57 318 640 1944",
  phoneHref: "tel:+573186401944",
  whatsapp: "573186401944",
  emails: {
    info: "info@gmvpcredifinanzas.com",
    service: "servicioalcliente@gmvpcredifinanzas.com",
    legal: "notificacionesjudiciales@gmvpcredifinanzas.com",
  },
  address: { city: "Bogotá", country: "Colombia" },
  parent: { name: "GMVP Group Enterprise", url: "https://gmvpgroupenterprise.com" },
  nav: [
    { href: "/nuestra-compania", label: "Compañía" },
    { href: "/servicios", label: "Servicios" },
    { href: "/educacion", label: "Educación financiera" },
    { href: "/politicas", label: "Políticas" },
    { href: "/contacto", label: "Contacto" },
  ],
} as const;

export const hero = {
  badge: "Asesoría en CIFIN-TransUnion y DataCrédito-Experian",
  title: ["Llega hasta donde", "te propongas."],
  accent: "Te llevamos más allá.",
  intro:
    "Cada persona puede llegar hasta donde desee y se lo proponga. Eso mismo hacemos nosotros: llegamos hasta donde nuestros clientes desean, y los llevamos más allá.",
};

export const welcome = {
  title: ["Atendemos a", "nivel nacional."],
  text: "Aquí encuentras todos nuestros servicios. Trabajamos de acuerdo con el reporte de cada persona para solucionar lo que te afecta en los servicios financieros o en la banca tradicional.",
  didYouKnow:
    "Puedes salir de las centrales de riesgo CIFIN-TransUnion y DataCrédito-Experian. Es cuestión de gestión, tiempo y dinero, y te permite volver a tener un buen historial de crédito, atractivo para el sector financiero, cooperativo, real y de telecomunicaciones.",
  sectors: ["Financiero", "Cooperativo", "Real", "Telecomunicaciones"],
  cta: {
    title: "¿Estás reportado y quieres volver a tener vida crediticia?",
    text: "Podemos ayudarte. Si estás en apuros, escríbenos: nuestro servicio al cliente te atiende 24/7.",
  },
};

export const story = {
  year: 2015,
  title: "Nacimos para que vuelvas a tener vida crediticia.",
  text: "Nacimos en 2015 de una necesidad de nuestro fundador: no existía una entidad a la cual acudir que guiara a las personas sobre cómo solucionar sus reportes en las centrales de riesgo, cómo saber de qué forma están reportadas en CIFIN-TransUnion y DataCrédito-Experian y qué posibilidades tienen para salir de ellas. Por eso creó esta compañía: para que todas las personas sepan cómo volver a tener historial crediticio.",
};

export const about = {
  who: [
    "Somos una compañía de asesoramiento financiero para personas naturales y jurídicas que necesitan asesoría sobre reportes en las centrales de riesgo, cómo mejorar su score o puntaje y un perfilamiento de su historial crediticio.",
  ],
  mission:
    "Ser una compañía de asesoramiento financiero para personas que estén iniciando su vida crediticia, o que deseen reiniciar o mejorar su historial crediticio, a través de soluciones de fácil acceso.",
  vision: "Lograr nuestro objetivo de crecimiento con clientes leales, productos de calidad y personal satisfecho.",
  valuesIntro:
    "Nuestros valores, orientados a nuestro equipo de trabajo, reúnen los elementos necesarios para cumplir nuestras metas corporativas.",
  values: [
    {
      title: "Actitud de equipo",
      text: "Un equipo idóneo y altamente calificado, con experiencia en el sector financiero: asesores financieros y abogados con amplio conocimiento en la Ley de Habeas Data (Ley 1266 de 2008), la ley de borrón y cuenta nueva (Ley 2157 de 2021) y el sector financiero en general.",
    },
    {
      title: "Pasión por el cliente",
      text: "Compromiso total y respeto por nuestros clientes, con gran calidez humana y vocación de servicio para todos.",
    },
    {
      title: "Compromiso",
      text: "Comprometidos con nuestros clientes desde el inicio hasta el final del servicio: es nuestra mayor prioridad.",
    },
    {
      title: "Innovación",
      text: "Innovamos todos los días para estar a la vanguardia y acercar esa innovación a nuestros clientes.",
    },
    {
      title: "Confianza",
      text: "Es nuestra mayor fortaleza. Demostramos seriedad, claridad y prontitud en lo que ofrecemos y en lo que hacemos.",
    },
    {
      title: "Agilidad",
      text: "Procesos ágiles, orientados a resolver los inconvenientes de nuestros clientes en el menor tiempo posible y con alta calidad.",
    },
  ],
};

export const services = [
  {
    slug: "asesorias",
    title: "Asesorías financieras",
    kicker: "Para personas naturales y jurídicas",
    text: "Asesoramos a personas reportadas en CIFIN-TransUnion y DataCrédito-Experian. Evaluamos toda su información y le ofrecemos las mejores alternativas para volver a tener historial y mejorar su puntaje, y así acceder al sistema financiero.",
    bullets: ["Diagnóstico de tu reporte", "Plan para mejorar tu puntaje", "Acompañamiento legal en Habeas Data"],
  },
  {
    slug: "negociacion-de-cartera",
    title: "Negociación de cartera en mora",
    kicker: "Para personas con deudas en mora",
    text: "Te acompañamos a negociar tus obligaciones en mora con las entidades acreedoras, para buscar un acuerdo de pago acorde con tu capacidad y avanzar hacia tu paz y salvo.",
    bullets: ["Revisión de tus obligaciones", "Negociación con tus acreedores", "Acuerdo de pago a tu medida"],
  },
  {
    slug: "compra-de-cartera",
    title: "Compra de cartera castigada",
    kicker: "Para personas naturales",
    text: "Compramos cartera castigada de entidades del sector financiero, cooperativo, real y de telecomunicaciones, analizada por nuestro departamento de riesgos crediticios para determinar su viabilidad y posterior saneamiento.",
    bullets: ["Sector financiero y cooperativo", "Sector real", "Telecomunicaciones"],
  },
] as const;

export const steps = [
  { title: "Diagnóstico", text: "Revisamos cómo estás reportado en las centrales de riesgo y entendemos tu historia." },
  { title: "Plan de mejora", text: "Asesores financieros y abogados diseñan contigo la ruta para mejorar tu puntaje." },
  { title: "Vuelves al sistema", text: "Construyes un historial sano y recuperas opciones en el sistema financiero, paso a paso." },
];

export const policies = {
  intro:
    "Nuestras políticas corporativas establecen el marco legal para brindar información clara y completa a nuestros clientes. Así aseguramos la confiabilidad y el respaldo de nuestro equipo frente a cada cliente.",
  collection: [
    { days: 30, title: "Cobro persuasivo", text: "A partir de los 30 días calendario de mora iniciamos un cobro persuasivo y amable." },
    { days: 60, title: "Cobro prejurídico", text: "A los 60 días calendario la obligación pasa a gestión prejurídica." },
    { days: 90, title: "Cobro judicial", text: "A los 90 días calendario la obligación se envía a cobro judicial." },
  ],
  data: "Nuestra política de manejo de datos personales se rige por lo establecido en la Ley 1581 de 2012.",
  risk:
    "Analizamos el riesgo de cada caso y de cada cartera que adquirimos para determinar su viabilidad, de acuerdo con nuestras políticas internas.",
};

export const education = [
  {
    title: "Paga a tiempo, siempre",
    text: "El hábito de pago es lo que más pesa en tu historial. Programa recordatorios o débitos automáticos para no atrasarte ni un día.",
    tag: "Hábitos",
  },
  {
    title: "Guarda tus paz y salvos",
    text: "Cuando termines de pagar una deuda, pide el paz y salvo y consérvalo: es tu soporte si tu reporte aparece desactualizado.",
    tag: "Soportes",
  },
  {
    title: "Revisa tu reporte con frecuencia",
    text: "Conocer cómo apareces en las centrales de riesgo te permite detectar errores a tiempo y solicitar su corrección.",
    tag: "Habeas Data",
  },
  {
    title: "Evita pedir muchos créditos a la vez",
    text: "Varias solicitudes en poco tiempo pueden afectar tu perfil. Planea y solicita solo lo que necesitas.",
    tag: "Estrategia",
  },
  {
    title: "Negocia antes de caer en mora",
    text: "Si ves que no podrás pagar, habla con tu acreedor antes. Un acuerdo a tiempo protege tu historial.",
    tag: "Deudas",
  },
  {
    title: "Conoce tus derechos",
    text: "La Ley de Habeas Data (Ley 1266 de 2008) y sus actualizaciones regulan cómo se reporta y cuánto tiempo permanece tu información. Te asesoramos para entenderla.",
    tag: "Legal",
  },
];

export const quiz = [
  {
    q: "¿Cómo describirías tu situación hoy?",
    options: [
      { label: "Nunca he tenido un crédito", score: { asesoria: 2 } },
      { label: "Estoy reportado(a) negativamente", score: { asesoria: 2 } },
      { label: "Tengo deudas en mora", score: { negociacion: 3 } },
      { label: "Represento a una entidad con cartera castigada", score: { cartera: 3 } },
    ],
  },
  {
    q: "¿Qué quieres lograr primero?",
    options: [
      { label: "Entender mi reporte", score: { asesoria: 2 } },
      { label: "Mejorar mi puntaje", score: { asesoria: 2 } },
      { label: "Negociar mis deudas en mora", score: { negociacion: 3 } },
      { label: "Vender cartera castigada", score: { cartera: 3 } },
    ],
  },
  {
    q: "¿Cuándo quieres empezar?",
    options: [
      { label: "Hoy mismo", score: {} },
      { label: "Este mes", score: {} },
      { label: "Solo estoy explorando", score: {} },
    ],
  },
] as const;

export const quizResults = {
  asesoria: {
    title: "Te recomendamos una Asesoría financiera",
    text: "Empecemos por un diagnóstico de tu reporte en CIFIN-TransUnion y DataCrédito-Experian y una ruta clara para mejorar tu puntaje.",
  },
  negociacion: {
    title: "Te recomendamos la Negociación de cartera en mora",
    text: "Revisemos tus obligaciones en mora y busquemos con tus acreedores un acuerdo de pago acorde con tu capacidad.",
  },
  cartera: {
    title: "Hablemos de Compra de cartera castigada",
    text: "Nuestro departamento de riesgos crediticios analizará la viabilidad de tu cartera y su saneamiento.",
  },
} as const;

export const disclaimer =
  "GMVP Credifinanzas S.A.S. presta servicios de asesoría financiera, negociación de cartera en mora y compra de cartera castigada, con el acompañamiento de asesores financieros y abogados, conforme a la ley.";
