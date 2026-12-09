// ── Datos reutilizables ─────────────────────────────────────
// WhatsApp: un solo número y UN SOLO mensaje para todo el sitio
// (botón flotante, tooltip, encabezado, CTA final y pie).
const whatsappNumber = "51926652223";
const whatsappMessage = "Hola, quisiera una demostración de SpiraGrados";

// Enlaces de otros productos: se completan con variables de entorno
// (.env o secretos del workflow). Si una variable no existe, el enlace
// NO se muestra en el pie, en vez de apuntar a "#".
const spiraDentalUrl = import.meta.env.PUBLIC_SPIRADENTAL_URL as string | undefined;
const spiraDocsUrl = import.meta.env.PUBLIC_SPIRADOCS_URL as string | undefined;

export const site = {
  // ── §9 SEO ──────────────────────────────────────────────
  seo: {
    title: "SpiraGrados | Sistema de grados y títulos para universidades",
    description:
      "Expedientes, resoluciones, diplomas firmados y reportes SUNEDU en un solo sistema. Solicite una demostración gratuita.",
    siteName: "SpiraGrados",
    locale: "es_PE",
    // Imagen de 1200×630 que debe existir en public/ (o src/assets).
    ogImage: "og-spiragrados.jpg",
    ogImageAlt: "SpiraGrados: grados y títulos universitarios sin papeleo",
    twitterCard: "summary_large_image",
  },

  // ── §7 Contacto ─────────────────────────────────────────
  contact: {
    whatsapp: "+51 926 652 223",
    whatsappNumber,
    whatsappMessage,
    whatsappLink: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
    // Texto del tooltip del botón de WhatsApp, en trato de "usted".
    // (Propuesta: reemplace el texto actual del tooltip por este.)
    whatsappTooltip: "¿Desea una demostración? Escríbanos por WhatsApp.",
    email: "info@spiratech.pe",
    phone: "+51 921 510 701",
    facebook: "https://www.facebook.com/spiratech/",
    company: "SPIRA TECH S.A.C.S.",
    ruc: "20616036603",
    address: "Jr. Otto Valladares I2 - 8, Ayacucho, Perú",

    // Mientras no exista el formulario conectado, estos enlaces abren el correo.
    // Cuando se conecte el formulario, demoHref pasa a "#demostracion".
    demoHref:
      "mailto:info@spiratech.pe?subject=Demostraci%C3%B3n%20SpiraGrados&body=Hola%2C%20quisiera%20solicitar%20una%20demostraci%C3%B3n%20gratuita%20de%20SpiraGrados.%0D%0A%0D%0AUniversidad%3A%0D%0ACargo%3A%0D%0ANombre%3A%0D%0ATel%C3%A9fono%3A%0D%0AN%C3%BAmero%20aproximado%20de%20graduados%20al%20a%C3%B1o%3A%0D%0A",

    datasheetHref:
      "mailto:info@spiratech.pe?subject=Ficha%20t%C3%A9cnica%20SpiraGrados&body=Hola%2C%20quisiera%20solicitar%20la%20ficha%20t%C3%A9cnica%20de%20SpiraGrados.%0D%0A%0D%0AUniversidad%3A%0D%0ACargo%3A%0D%0ANombre%3A%0D%0ATel%C3%A9fono%3A%0D%0AN%C3%BAmero%20aproximado%20de%20graduados%20al%20a%C3%B1o%3A%0D%0A",
  },

  // ── Formulario de demostración (textos en trato de "usted") ──
  demoForm: {
    id: "demostracion",
    title: "Solicite una demostración gratuita",
    intro: "Déjenos sus datos y le mostraremos el sistema con el proceso de su universidad.",
    fields: {
      university: { label: "Universidad", placeholder: "Nombre de su universidad" },
      role: { label: "Cargo", placeholder: "Por ejemplo: Secretario(a) General" },
      name: { label: "Nombre y apellido", placeholder: "Su nombre completo" },
      phone: { label: "Teléfono", placeholder: "+51 900 000 000" },
      graduates: { label: "Graduados al año (aproximado)", placeholder: "Por ejemplo: 800" },
    },
    consent:
      "Acepto que Spira Tech use mis datos para contactarme sobre SpiraGrados, según la política de privacidad.",
    submit: "Solicitar demostración",
    sending: "Enviando…",
    success: "Gracias. Recibimos su solicitud y nos comunicaremos con usted pronto.",
    error:
      "No pudimos enviar su solicitud. Inténtelo de nuevo o escríbanos por WhatsApp.",
    required: "Este campo es obligatorio.",
    consentRequired: "Debe aceptar el tratamiento de sus datos para continuar.",
  },

  // ── §4.1 Header ─────────────────────────────────────────
  header: {
    tagline: "un producto de Spira Tech",
    links: [
      { label: "Beneficios", href: "#beneficios" },
      { label: "Cómo trabajamos", href: "#como-trabajamos" },
      { label: "Preguntas", href: "#preguntas" },
    ],
    cta: "Solicitar demostración gratuita",
    ctaHref:
      "mailto:info@spiratech.pe?subject=Demostraci%C3%B3n%20SpiraGrados&body=Hola%2C%20quisiera%20solicitar%20una%20demostraci%C3%B3n%20gratuita%20de%20SpiraGrados.%0D%0A%0D%0AUniversidad%3A%0D%0ACargo%3A%0D%0ANombre%3A%0D%0ATel%C3%A9fono%3A%0D%0AN%C3%BAmero%20aproximado%20de%20graduados%20al%20a%C3%B1o%3A%0D%0A",
  },

  // ── §3 + §4.2 Hero ──────────────────────────────────────
  hero: {
    eyebrow: "GRADOS Y TÍTULOS UNIVERSITARIOS",
    titleStart: "Grados y títulos",
    titleHighlight: "sin papeleo:",
    titleEnd: "del expediente al diploma firmado, en un solo sistema.",
    lead: "SpiraGrados ordena todo el proceso de grados y títulos de su universidad, genera resoluciones y diplomas de toda una sesión en minutos y deja listos sus reportes para SUNEDU.",
    ctaPrimary: "Solicitar demostración gratuita",
    ctaSecondary: "Solicitar ficha técnica",
    identity: "Tecnología para la gestión universitaria",
    chips: [
      { icon: "lucide:shield-check", text: "Gestión segura" },
      { icon: "lucide:file-check-2", text: "Documentos digitales" },
      { icon: "lucide:qr-code", text: "Verificación QR" },
    ],
    diploma: {
      university: "UNIVERSIDAD DEMO",
      universitySubtitle: "INSTITUCIÓN DE EDUCACIÓN SUPERIOR",
      titleTop: "SE OTORGA EL PRESENTE",
      titleMain: "DIPLOMA",
      titleBottom: "DE GRADO ACADÉMICO Y TÍTULO PROFESIONAL",
      bodyIntro: "La Universidad confiere a:",
      recipient: "NOMBRE DEL EGRESADO",
      bodyText:
        "Por haber culminado satisfactoriamente sus estudios, demostrando dedicación, disciplina y responsabilidad.",
      degree: "GRADO ACADÉMICO Y TÍTULO PROFESIONAL",
      location: "Ciudad, Perú · Mes Año",
      signature1Role: "RECTOR",
      signature1Sub: "Autoridad universitaria",
      signature2Role: "SECRETARIO GENERAL",
      signature2Sub: "Firma autorizada",
      badgeTop: {
        title: "Validación segura",
        subtitle: "Documentos verificables",
      },
      badgeBottom: {
        title: "Verificación pública",
        subtitle: "Consulta mediante QR",
      },
    },
  },

  // ── §4.3 El problema ────────────────────────────────────
  problem: {
    id: "problema",
    title: "El problema",
    illustrationLabel:
      "Ilustración de papeles apilados, una hoja de cálculo con errores, un reloj y documentos que viajan entre oficinas",
    items: [
      { icon: "lucide:file-spreadsheet", title: "Expedientes en Excel y papel" },
      { icon: "lucide:files", title: "Resoluciones y diplomas hechos uno por uno" },
      { icon: "lucide:clipboard-list", title: "Reportes a SUNEDU rehechos a mano" },
      { icon: "lucide:hourglass", title: "Firmas que tardan semanas" },
    ],
  },

  // ── §4.4 Antes / después ────────────────────────────────
  beforeAfter: {
    id: "antes-despues",
    title: "De un proceso lento a uno ordenado",
    rows: [
      {
        before: "Expedientes dispersos en Excel y papel.",
        after: "Expedientes ordenados, con historial y en un solo lugar.",
      },
      {
        before: "Resoluciones y diplomas preparados uno por uno.",
        after: "Documentos de toda una sesión generados en minutos.",
      },
      {
        before: "Reportes a SUNEDU rehechos a mano.",
        after: "Información lista para sus reportes, sin volver a digitarla.",
      },
      {
        before: "Firmas que tardan semanas.",
        after: "Autoridades que firman desde el sistema, sin trasladar documentos.",
      },
    ],
  },

  // ── §4.5 Beneficios ─────────────────────────────────────
  benefits: {
    id: "beneficios",
    title: "Beneficios",
    items: [
      {
        icon: "lucide:layers",
        title: "Todo el proceso en un solo lugar",
        text: "Expedientes, sesiones de consejo, resoluciones y diplomas, ordenados y con historial.",
      },
      {
        icon: "lucide:file-check-2",
        title: "Diplomas y resoluciones en minutos",
        text: "Genere los documentos de toda una sesión de una sola vez, con el formato oficial de su universidad.",
      },
      {
        icon: "lucide:bar-chart-3",
        title: "Reportes SUNEDU sin rehacer Excel",
        text: "La información queda lista para sus reportes ante SUNEDU, sin volver a digitarla.",
      },
      {
        icon: "lucide:pen-tool",
        title: "Firmas de autoridades más rápidas",
        text: "Decanos, Secretaría General y Rectorado firman desde el sistema, sin trasladar documentos.",
      },
      {
        icon: "lucide:qr-code",
        title: "Diplomas verificables",
        text: "Cualquier empleador comprueba la autenticidad de un diploma con un código QR.",
      },
      {
        icon: "lucide:shield-check",
        title: "Control y trazabilidad",
        text: "Cada acción queda registrada: quién hizo qué y cuándo, lista para cualquier auditoría.",
      },
    ],
  },

  // ── §4.6 Para cada área ─────────────────────────────────
  audiences: {
    id: "para-cada-area",
    title: "Para cada área",
    items: [
      {
        icon: "lucide:file-badge",
        title: "Unidad de grados y títulos",
        message: "Prepare cada sesión de consejo en horas, no en semanas.",
      },
      {
        icon: "lucide:bar-chart-3",
        title: "Responsable SUNEDU",
        message: "Sus reportes listos, sin volver a digitar la información.",
      },
      {
        icon: "lucide:pen-tool",
        title: "Autoridades y Secretaría General",
        message: "Firme toda una sesión en minutos, sabiendo exactamente qué firma.",
      },
      {
        icon: "lucide:server",
        title: "Oficina de TI",
        message:
          "Una solución segura, con respaldos y soporte, que se adapta a la infraestructura de la universidad.",
      },
    ],
  },

  // ── §4.7 Cómo trabajamos ────────────────────────────────
  howWeWork: {
    id: "como-trabajamos",
    title: "Cómo trabajamos con su universidad",
    steps: [
      { title: "Demostración", text: "Conocemos su proceso y le mostramos el sistema." },
      { title: "Propuesta adaptada a sus formatos", text: "Ajustamos la propuesta a los formatos y procedimientos de su universidad." },
      { title: "Implementación y capacitación", text: "Ponemos el sistema en marcha y capacitamos a su equipo." },
      { title: "Acompañamiento y soporte", text: "Continuamos acompañando a la universidad después de la implementación." },
    ],
  },

  // ── §4.8 Confianza ──────────────────────────────────────
  trust: {
    id: "confianza",
    title: "Confianza",
    items: [
      { icon: "lucide:building-2", title: "SPIRA TECH S.A.C.S.", text: "RUC 20616036603" },
      { icon: "lucide:map-pin", title: "Domicilio", text: "Jr. Otto Valladares I2 - 8, Ayacucho, Perú" },
      { icon: "lucide:lock", title: "Información protegida", text: "La información de cada universidad es privada y está protegida." },
      { icon: "lucide:history", title: "Registro de actividad", text: "Cada acción queda registrada para cualquier auditoría." },
      { icon: "lucide:life-buoy", title: "Soporte", text: "Acompañamiento y soporte cercano." },
    ],
  },

  // ── §4.9 Plataforma académica (CertiSpira) ──────────────
  academicSuite: {
    id: "plataforma-academica",
    eyebrow: "ECOSISTEMA SPIRA",
    titleLine1: "Dos plataformas.",
    titleLine2: "Una sola visión.",
    intro:
      "Soluciones especializadas que trabajan en conjunto para transformar la gestión de grados, títulos y documentos académicos de su universidad.",
    spiraGrados: {
      tag: "PLATAFORMA 01",
      kicker: "Gestión universitaria",
      name: "SpiraGrados",
      text: "Administre todo el proceso de grados y títulos desde un solo lugar, con expedientes, sesiones, resoluciones y diplomas organizados.",
      chips: ["Expedientes", "Diplomas", "Reportes"],
    },
    certiSpira: {
      tag: "PLATAFORMA 02",
      kicker: "Documentación académica",
      name: "CertiSpira",
      text: "Simplifique la emisión y gestión de certificados de estudios, ofreciendo una experiencia digital más ágil y organizada.",
      chips: ["Certificados", "Verificación", "Código QR"],
    },
    connectorLabel: "INTEGRACIÓN",
    benefitTitle: "Un ecosistema diseñado para su universidad",
    benefitText: "Tecnología especializada para una gestión académica más eficiente.",
    cta: "Conocer CertiSpira",
    ctaHref: "https://certispira.spiratech.pe",
    closing: "SPIRA TECH · INNOVACIÓN PARA LA GESTIÓN ACADÉMICA",
  },

  // ── §4.11 FAQ ───────────────────────────────────────────
  // (también sirve de fuente para el JSON-LD FAQPage)
  faq: {
    id: "preguntas",
    title: "Preguntas frecuentes",
    items: [
      {
        q: "¿Se adapta a nuestros formatos de diploma y resolución?",
        a: "Sí. Trabajamos con los formatos oficiales de su universidad.",
      },
      {
        q: "¿Ayuda con los reportes para SUNEDU?",
        a: "Sí. La información queda lista para sus reportes; la presentación la realiza la universidad.",
      },
      {
        q: "¿Podemos incorporar nuestros expedientes anteriores?",
        a: "Lo evaluamos en la propuesta según el estado de su información.",
      },
      {
        q: "¿Dónde se guardan los datos?",
        a: "En la nube o en los servidores de su universidad, según lo que se acuerde.",
      },
      {
        q: "¿Cuánto toma implementarlo?",
        a: "Depende del volumen y de la integración; lo precisamos en la propuesta.",
      },
      {
        q: "¿Incluye capacitación y soporte?",
        a: "Sí.",
      },
    ],
  },

  // ── §4.12 CTA final ─────────────────────────────────────
  finalCta: {
    id: "contacto",
    title: "Agende una demostración gratuita y sin compromiso para su universidad",
    emailLabel: "Correo",
    phoneLabel: "Teléfono",
    whatsappLabel: "WhatsApp",
  },

  // ── Subpáginas (estructura lista; los textos llegan después) ──
  // Rutas finales: /registro-grados-titulos-sunedu, etc.
  // Los títulos son provisionales hasta recibir el contenido.
  subpages: [
    {
      slug: "registro-grados-titulos-sunedu",
      title: "Registro de grados y títulos para SUNEDU",
      description: "Pendiente: texto de la página.",
    },
    {
      slug: "diplomas-digitales-verificacion-qr",
      title: "Diplomas digitales con verificación QR",
      description: "Pendiente: texto de la página.",
    },
    {
      slug: "firma-digital-diplomas",
      title: "Firma digital de diplomas",
      description: "Pendiente: texto de la página.",
    },
  ],

  // ── §4.13 Footer ────────────────────────────────────────
  footer: {
    tagline: "un producto de Spira Tech",
    // Solo se muestran los productos que tienen enlace real.
    otherProducts: [
      { name: "CertiSpira", href: "https://certispira.spiratech.pe" },
      { name: "SpiraDental", href: spiraDentalUrl },
      { name: "SpiraDocs", href: spiraDocsUrl },
    ].filter((product): product is { name: string; href: string } => Boolean(product.href)),
    privacyLabel: "Privacidad",
    // Ruta interna: el pie le antepone BASE_URL.
    privacyHref: "/privacidad",
  },
};
