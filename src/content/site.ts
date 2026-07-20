import {
  Bot,
  Boxes,
  ClipboardList,
  Clock,
  Code2,
  Headset,
  LifeBuoy,
  PenTool,
  Rocket,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  siNextdotjs,
  siPostgresql,
  siStripe,
  siTypescript,
  siVercel,
  siWhatsapp,
  type SimpleIcon,
} from "simple-icons";

export type NavLink = { label: string; href: string };

export type Metric = { value: string; label: string };

export type TechLogo = {
  name: string;
  /** `null` cuando simple-icons no distribuye la marca; se usa wordmark. */
  icon: SimpleIcon | null;
};

export type Problem = { icon: LucideIcon; title: string; description: string };

export type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
};

export type ProcessStep = {
  icon: LucideIcon;
  title: string;
  description: string;
  duration: string;
};

const WHATSAPP_NUMBER = "51983791910";
const WHATSAPP_MESSAGE = "Hola Andari, quisiera agendar una demo";

export const site = {
  name: "Andari",
  tagline:
    "Consultora de software a medida, automatización y agentes de IA para pequeñas y medianas empresas.",

  nav: {
    links: [
      { label: "Inicio", href: "#inicio" },
      { label: "Servicios", href: "#servicios" },
      { label: "Proceso", href: "#proceso" },
      { label: "Contacto", href: "#contacto" },
    ] satisfies NavLink[],
    cta: { label: "Agendar llamada", href: "#contacto" },
  },

  whatsapp: {
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    label: "Escríbenos por WhatsApp",
  },

  hero: {
    /** Dos líneas: el salto es intencional, no depende del ancho del viewport. */
    titleLines: ["Automatiza tu negocio en 30 días,", "no en 6 meses"],
    subtitle:
      "Diseñamos software a medida, automatizaciones y agentes de IA que se integran con lo que ya usas. Sin proyectos eternos ni licencias que no necesitas.",
    primaryCta: { label: "Agendar diagnóstico gratis", href: "#contacto" },
    secondaryCta: { label: "Ver nuestros servicios", href: "#servicios" },
  },

  techStack: {
    eyebrow: "Nuestro stack tecnológico",
    title: "Herramientas probadas por millones de empresas",
    description:
      "No reinventamos la rueda. Construimos sobre tecnología madura, documentada y con soporte a largo plazo, para que tu equipo nunca quede atado a nosotros.",
    metrics: [
      { value: "30 días", label: "Del diagnóstico a la primera versión en producción." },
      { value: "60%", label: "De reducción promedio en tareas manuales de nuestros clientes." },
    ] satisfies Metric[],
    logos: [
      { name: "Next.js", icon: siNextdotjs },
      { name: "TypeScript", icon: siTypescript },
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "AWS", icon: null },
      { name: "Vercel", icon: siVercel },
      { name: "OpenAI", icon: null },
      { name: "WhatsApp Business API", icon: siWhatsapp },
      { name: "Stripe", icon: siStripe },
    ] satisfies TechLogo[],
  },

  problems: {
    eyebrow: "Los problemas de siempre",
    title: "Si algo de esto te suena, no es culpa de tu equipo",
    description:
      "La mayoría de PyMEs no tiene un problema de esfuerzo, sino de herramientas que nunca se diseñaron para su operación.",
    items: [
      {
        icon: ClipboardList,
        title: "Procesos que viven en Excel",
        description:
          "Planillas que solo una persona entiende, se rompen al compartirlas y obligan a rehacer el mismo trabajo cada mes.",
      },
      {
        icon: Boxes,
        title: "Información dispersa",
        description:
          "Datos repartidos entre el ERP, el correo, WhatsApp y carpetas compartidas. Nadie sabe cuál es la versión correcta.",
      },
      {
        icon: Headset,
        title: "Atención al cliente saturada",
        description:
          "El equipo responde las mismas veinte preguntas todos los días en lugar de atender los casos que sí requieren criterio.",
      },
      {
        icon: Clock,
        title: "Software que no acompaña",
        description:
          "Sistemas genéricos que cobran por usuario, no se integran entre sí y te obligan a adaptar tu operación al programa.",
      },
    ] satisfies Problem[],
  },

  services: {
    eyebrow: "Nuestras soluciones",
    title: "Tres formas de resolverlo",
    description:
      "Empezamos por el cuello de botella más caro de tu operación y avanzamos desde ahí.",
    items: [
      {
        id: "software",
        icon: Code2,
        title: "Software a medida",
        description:
          "Aplicaciones web hechas para tu operación real: los flujos que ya usas, sin módulos de más ni licencias por usuario.",
        bullets: [
          "Portales internos y de clientes",
          "Integración con tu ERP o contabilidad",
          "Reportes y tableros en tiempo real",
        ],
      },
      {
        id: "automatizacion",
        icon: Workflow,
        title: "Automatización de procesos",
        description:
          "Conectamos las herramientas que ya pagas para que el trabajo repetitivo ocurra solo, sin copiar y pegar entre sistemas.",
        bullets: [
          "Facturación y cobranzas automáticas",
          "Sincronización entre sistemas",
          "Alertas y aprobaciones sin correos",
        ],
      },
      {
        id: "agentes-ia",
        icon: Bot,
        title: "Agentes de IA",
        description:
          "Asistentes que responden con la información de tu empresa, atienden por WhatsApp y escalan a una persona cuando hace falta.",
        bullets: [
          "Atención al cliente 24/7",
          "Búsqueda sobre tus documentos",
          "Clasificación y derivación de casos",
        ],
      },
    ] satisfies Service[],
  },

  process: {
    eyebrow: "Cómo trabajamos",
    title: "Cuatro pasos, sin sorpresas",
    description:
      "Cada etapa termina en algo que puedes ver y usar. Si no hay valor claro, no pasamos a la siguiente.",
    steps: [
      {
        icon: Rocket,
        title: "Diagnóstico",
        description:
          "Mapeamos tu operación y elegimos el proceso con mayor retorno. Sin costo y sin compromiso.",
        duration: "Semana 1",
      },
      {
        icon: PenTool,
        title: "Diseño",
        description:
          "Definimos el alcance, la interfaz y las integraciones. Apruebas un prototipo antes de que escribamos código.",
        duration: "Semana 2",
      },
      {
        icon: Code2,
        title: "Desarrollo",
        description:
          "Construimos por entregas semanales. Ves el avance funcionando, no un informe de estado.",
        duration: "Semanas 3 y 4",
      },
      {
        icon: LifeBuoy,
        title: "Soporte",
        description:
          "Capacitamos a tu equipo, entregamos el código y acompañamos la operación mientras lo necesites.",
        duration: "Continuo",
      },
    ] satisfies ProcessStep[],
  },

  cta: {
    eyebrow: "Empecemos",
    title: "Cuéntanos qué te está costando más tiempo",
    description:
      "Agenda un diagnóstico de 30 minutos. Salimos de esa llamada con una propuesta concreta o con la recomendación honesta de que no nos necesitas.",
    form: {
      submitLabel: "Solicitar diagnóstico",
      note: "Te respondemos en menos de 24 horas hábiles.",
      fields: {
        name: { label: "Nombre", placeholder: "Ana Rodríguez" },
        email: { label: "Correo", placeholder: "ana@empresa.com" },
        company: { label: "Empresa", placeholder: "Nombre de tu empresa" },
        message: {
          label: "¿Qué proceso te gustaría resolver?",
          placeholder: "Cuéntanos brevemente qué te está tomando más tiempo del que debería.",
        },
      },
    },
  },

  footer: {
    columns: [
      {
        title: "Servicios",
        links: [
          { label: "Software a medida", href: "#servicios" },
          { label: "Automatización", href: "#servicios" },
          { label: "Agentes de IA", href: "#servicios" },
        ] satisfies NavLink[],
      },
      {
        title: "Empresa",
        links: [
          { label: "Proceso", href: "#proceso" },
          { label: "Contacto", href: "#contacto" },
        ] satisfies NavLink[],
      },
    ],
    contact: {
      email: "hola@andari.com",
      whatsappLabel: "+51 983 791 910",
    },
    legal: `© ${new Date().getFullYear()} Andari. Todos los derechos reservados.`,
  },
} as const;
