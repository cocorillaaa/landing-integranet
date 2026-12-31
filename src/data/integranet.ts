import { withBase } from '../utils/url';

export interface ClientLogo {
  name: string;
  sector: string;
  src: string;
  isMonochromeWhite: boolean;
}

export interface PartnerLogo {
  name: string;
  role: string;
  src: string;
  width: number;
  height: number;
  isMonochromeWhite: boolean;
  hasColorBg?: boolean;
}

export interface InfraArea {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  tagline: string;
  description: string;
  services: string[];
  partners: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  metric: { value: string; label: string };
}

export interface DevPillar {
  id: string;
  index: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  meta: string[];
  solves: string;
  ctaLabel: string;
  tabTarget: 'tc' | 'pv' | 'ai';
  isEditablePlaceholder?: boolean;
  note?: string;
}

export interface RoleSolution {
  id: string;
  role: string;
  fullTitle: string;
  pain: string;
  solution: string;
  division: 'Infraestructura' | 'Desarrollo & IA' | 'Integral';
  tags: string[];
}

export interface OfficePhoto {
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  category: 'General' | 'Infraestructura' | 'Desarrollo & IA' | 'Soporte';
  question: string;
  answer: string;
}

export const COMPANY = {
  brand: 'Integranet',
  legalName: 'Grupo JFTI Soluciones S.A. de C.V.',
  foundedYear: 2010,
  yearsExperience: '+15 años',
  city: 'Ensenada, Baja California, México',
  website: 'https://integranetsoluciones.com/',
  logoWhite: withBase('/assets/brand/integranet-logo-white.png'),
  slogans: [
    'Infraestructura que sí funciona... desde el primer enlace.',
    'No solo conectamos... validamos y garantizamos el desempeño.',
    'Cuando sabes trabajar, ¡se nota!',
  ],
  aboutShort:
    'Ensenada, B.C. · Desde 2010 · Infraestructura certificada, ERP/POS e IA.',
  vision:
    'Ser la firma referente en tecnología binacional de infraestructura y software en la frontera norte.',
  mission:
    'Innovación tecnológica en infraestructura y nube para impulsar seguridad y eficiencia operativa.',
};

export const CONTACT = {
  phoneDisplay: '646 206 03 13',
  phoneHref: 'tel:+526462060313',
  whatsappDisplay: '646 193 41 05',
  whatsappHref: 'https://wa.me/526461934105?text=Hola%2C%20me%20interesa%20cotizar%20un%20proyecto%20con%20Integranet',
  email: 'contacto@integranetsoluciones.com',
  emailHref: 'mailto:contacto@integranetsoluciones.com',
  addressLine1: 'Isla Santa Catalina 198, Nueva Ensenada',
  addressLine2: 'Ensenada, Baja California, C.P. 22887',
  addressFull: 'Isla Santa Catalina 198, Nueva Ensenada, Ensenada, Baja California, 22887',
  facebookLabel: 'SolucionesIntegranet',
  facebookHref: 'https://www.facebook.com/SolucionesIntegranet',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3388.8214153036733!2d-116.61025668451465!3d31.857074537625103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80d88d8745be4277%3A0x5fa82392a6090e88!2sIntegranet!5e0!3m2!1sen!2smx!4v1520918208987',
};

export const METHODOLOGY_STAGES = [
  {
    step: '01',
    title: 'Diagnóstico',
    summary: 'Auditoría técnica y operativa.',
    keywords: ['Auditoría técnica', 'Cuellos de botella', 'Plan de acción'],
  },
  {
    step: '02',
    title: 'Diseño',
    summary: 'Arquitectura a la medida.',
    keywords: ['Arquitectura', 'ERP · POS · IA', 'A la medida'],
  },
  {
    step: '03',
    title: 'Implementación',
    summary: 'Ejecución certificada en sitio y nube.',
    keywords: ['En sitio y nube', 'Fluke · REPSE · DC3', 'Capacitación'],
  },
  {
    step: '04',
    title: 'Seguimiento',
    summary: 'Monitoreo y consultoría permanente.',
    keywords: ['Monitoreo 24/7', 'Soporte proactivo', 'Consultoría'],
  },
];

export const INFRASTRUCTURE_AREAS: InfraArea[] = [
  {
    id: 'conectividad',
    index: '01',
    shortTitle: 'Conectividad y Fibra',
    title: 'Conectividad, Redes y Fibra Óptica',
    tagline: 'Redes certificadas con seguimiento continuo.',
    description:
      'Diseñamos, instalamos y certificamos redes de voz, datos y fibra óptica bajo estándares internacionales. Cada enlace se entrega validado con pruebas Fluke Networks y consultoría permanente para garantizar continuidad.',
    services: [
      'Voz, datos y CCTV',
      'Fusión y fibra óptica',
      'Cableado estructurado',
      'WiFi UniFi / Cisco',
      'Telefonía IP',
    ],
    partners: ['Panduit', 'Cisco', 'UniFi'],
    image: withBase('/assets/photos/infra-rack-panduit-hikvision.jpg'),
    imageWidth: 1600,
    imageHeight: 1200,
    imageAlt: 'Rack Panduit con cableado estructurado Cat6 etiquetado y equipo Hikvision instalado por Integranet',
    metric: { value: 'Fluke', label: 'Certificación en cada nodo' },
  },
  {
    id: 'seguridad-energia',
    index: '02',
    shortTitle: 'Seguridad y Automatización',
    title: 'Seguridad Electrónica, Energía y Automatización',
    tagline: 'Seguridad integral y soporte permanente.',
    description:
      'Protegemos instalaciones críticas, plantas de manufactura y complejos corporativos combinando videovigilancia avanzada, controles de acceso, energía confiable y automatización industrial con acompañamiento continuo.',
    services: [
      'CCTV y Hik-Central',
      'Control de acceso',
      'Energía y respaldo',
      'Automatización IT / OT',
    ],
    partners: ['Hikvision', 'Fortinet'],
    image: withBase('/assets/photos/infra-cctv-monitoreo-hd.jpg'),
    imageWidth: 1152,
    imageHeight: 864,
    imageAlt: 'Centro de monitoreo CCTV industrial con pantallas de videovigilancia implementado por Integranet',
    metric: { value: 'VASP', label: 'Partner certificado Hikvision' },
  },
  {
    id: 'servidores-soporte',
    index: '03',
    shortTitle: 'Servidores, Nube y Soporte',
    title: 'Servidores, Nube y Soporte TI Especializado',
    tagline: 'Cómputo on-premise y cloud.',
    description:
      'Consolidamos la operación tecnológica de tu empresa desde el centro de datos físico hasta la nube pública, sumando licenciamiento oficial, arrendamiento de equipo y consultoría TI preventiva y correctiva.',
    services: [
      'Servidores On-Prem y AWS',
      'Licenciamiento oficial',
      'Venta y arrendamiento',
      'Soporte y consultoría TI',
    ],
    partners: ['AWS', 'Dell Technologies', 'Lenovo', 'Fortinet'],
    image: withBase('/assets/photos/infra-rack-team.jpg'),
    imageWidth: 530,
    imageHeight: 353,
    imageAlt: 'Equipo técnico de Integranet configurando servidores en rack empresarial',
    metric: { value: '24/7', label: 'Seguimiento permanente' },
  },
];

export const DEVELOPMENT_PILLARS: DevPillar[] = [
  {
    id: 'truckcontrol',
    index: '01',
    badge: 'ERP AUTOTRANSPORTE',
    title: 'TruckControl ERP',
    description:
      'Más de 10 años innovando en el sector de autotransporte de carga. Plataforma ERP modular que centraliza operación, tráfico GPS, mantenimiento, finanzas y cumplimiento fronterizo.',
    highlights: [
      'Apps móviles para Chofer, Guardia, Tráfico y Gerencia',
      'Tráfico, rutas GPS, taller, refacciones y costeo de unidades',
      'Carta Porte y e-Manifest enlazados a CONTPAQi Comercial y QuickBooks',
      'Business Intelligence, Big Data, C-TPAT, compras, nóminas y bancos',
    ],
    meta: ['+10 años', 'Binacional', 'Modular'],
    solves: 'Centraliza flotas, talleres, costos y cumplimiento fronterizo con seguimiento continuo.',
    ctaLabel: 'Explorar TruckControl',
    tabTarget: 'tc',
  },
  {
    id: 'pv-integra',
    index: '02',
    badge: 'PUNTO DE VENTA CLOUD',
    title: 'PVIntegra',
    description:
      'Digitalización y modernización en la nube para PyMEs: pedidos en línea, pagos digitales, entregas a domicilio geolocalizadas y control multi-sucursal en tiempo real.',
    highlights: [
      'Pedidos en línea, tienda móvil y pagos digitales integrados',
      'App Repartidor con GPS y asignación automática al más cercano',
      'Control multi-sucursal: ventas, inventarios, cortes y mermas',
      'Autofacturación desde ticket, comanda digital y KPIs en vivo',
    ],
    meta: ['Cloud', 'Multi-sucursal', 'PyMEs'],
    solves: 'Elimina operación aislada y da visibilidad total de ventas, inventario y entregas.',
    ctaLabel: 'Explorar PVIntegra',
    tabTarget: 'pv',
  },
  {
    id: 'software-ia',
    index: '03',
    badge: 'MEDIDA + AGENTES IA',
    title: 'Desarrollos a la Medida e IA',
    description:
      'Resolvemos tu problemática diseñando software a la medida, soluciones con IA, integraciones de IA en procesos y creación y gestión de agentes con seguimiento permanente.',
    highlights: [
      'Soluciones con IA diseñadas a la medida de tu negocio',
      'Integraciones de IA en procesos, ERPs, CRMs y bases SQL',
      'Creación y gestión de agentes autónomos 24/7',
      'Aplicaciones web, portales corporativos, APIs y DBA',
    ],
    meta: ['A la medida', 'Integraciones IA', 'Agentes 24/7'],
    solves: 'Conecta sistemas aislados, automatiza captura y acompaña la evolución de tu operación.',
    ctaLabel: 'Explorar Software e IA',
    tabTarget: 'ai',
  },
];

export const AI_PILLARS = [
  {
    index: '01',
    key: 'soluciones',
    title: 'Soluciones con IA',
    description:
      'Aplicaciones, asistentes internos y herramientas potenciadas con inteligencia artificial diseñadas a la medida de la problemática de tu negocio.',
    capabilities: ['Asistentes internos', 'Lectura documental', 'Análisis operativo'],
    icon: 'soluciones' as const,
  },
  {
    index: '02',
    key: 'integraciones',
    title: 'Integraciones de IA en procesos',
    description:
      'Conectamos inteligencia artificial directamente a tus ERPs, CRMs, bases de datos SQL, flujos internos y canales como WhatsApp sin reemplazar tu operación.',
    capabilities: ['ERPs y CRMs', 'Bases SQL y APIs', 'WhatsApp empresarial'],
    icon: 'integraciones' as const,
  },
  {
    index: '03',
    key: 'agentes',
    title: 'Creación y gestión de agentes',
    description:
      'Diseño, despliegue, monitoreo, seguimiento y consultoría permanente sobre agentes autónomos 24/7 para atención, ventas y operación empresarial.',
    capabilities: ['Agentes 24/7', 'Monitoreo continuo', 'Mejora permanente'],
    icon: 'agentes' as const,
  },
];

export const CUSTOM_SOFTWARE_IA = {
  title: 'Desarrollos a la Medida e IA',
  subtitle: 'Ingeniería de software + Inteligencia Artificial aplicada a tu operación',
  description:
    'No entregamos plantillas genéricas: analizamos tu problemática real, diseñamos la solución exacta, implementamos sobre tus sistemas actuales y damos seguimiento y consultoría permanente.',
  tracks: [
    {
      key: 'soluciones',
      tabLabel: 'Soluciones con IA',
      eyebrow: 'Eje IA 01 · Aplicaciones inteligentes',
      title: 'Soluciones con IA diseñadas para tus retos reales',
      summary:
        'Creamos herramientas y aplicaciones con inteligencia artificial enfocadas en resolver cuellos de botella concretos de lectura documental, atención interna y análisis de datos.',
      deliverables: [
        'Asistentes internos con tus manuales',
        'Extracción de correos y PDFs',
        'Consultas en lenguaje natural',
        'Portales web con IA',
      ],
      stack: ['Modelos LLM', 'APIs privadas', 'Portales Web', 'Control de acceso'],
      ctaOption: 'Integración con Agentes de IA',
    },
    {
      key: 'integraciones',
      tabLabel: 'Integraciones en procesos',
      eyebrow: 'Eje IA 02 · Conexión con tus sistemas',
      title: 'Integraciones de IA en procesos y sistemas existentes',
      summary:
        'Conectamos IA directamente a los ERPs, CRMs, bases de datos y canales que tu equipo ya utiliza para eliminar doble captura y acelerar decisiones sin cambiar de plataforma.',
      deliverables: [
        'Enlace TruckControl · PVIntegra · CONTPAQi',
        'Flujos WhatsApp, correo y formularios',
        'Conexión segura SQL y APIs',
        'Validaciones y alertas automáticas',
      ],
      stack: ['ERPs & CRMs', 'SQL / DBA', 'Webhooks & APIs', 'WhatsApp Business'],
      ctaOption: 'Integración con Agentes de IA',
    },
    {
      key: 'agentes',
      tabLabel: 'Gestión de agentes',
      eyebrow: 'Eje IA 03 · Operación continua',
      title: 'Creación y gestión de agentes autónomos 24/7',
      summary:
        'Diseñamos, desplegamos, monitoreamos y optimizamos agentes de IA de principio a fin, con trazabilidad, reglas de negocio claras y consultoría permanente.',
      deliverables: [
        'Atención y cotización 24/7',
        'Recepción, despacho y cierre',
        'Supervisión y ajuste de reglas',
        'Soporte y mejora continua',
      ],
      stack: ['Despliegue 24/7', 'Trazabilidad', 'Guardrails', 'Consultoría continua'],
      ctaOption: 'Integración con Agentes de IA',
    },
    {
      key: 'medida',
      tabLabel: 'Software a la medida',
      eyebrow: 'Ingeniería empresarial',
      title: 'Aplicaciones web, APIs y portales hechos para tu empresa',
      summary:
        'Desarrollamos sistemas robustos en nube o servidor propio cuando el software comercial no cubre tus reglas de negocio, integrándolos con toda tu infraestructura TI.',
      deliverables: [
        'Portales web y clientes',
        'Apps móviles en tiempo real',
        'Administración de bases SQL (DBA)',
        'Mantenimiento y seguridad continua',
      ],
      stack: ['Web Apps', 'Apps móviles', 'Cloud AWS / On-Prem', 'DBA & APIs'],
      ctaOption: 'Desarrollo de Software a la Medida',
    },
  ],
};

export const TRUCKCONTROL_ERP = {
  title: 'TruckControl ERP',
  subtitle: 'Ecosistema integral para autotransporte de carga',
  experience: 'Más de 10 años de experiencia automatizando flotas y logística binacional.',
  logo: withBase('/assets/software/truckcontrol-logo.png'),
  logoAlt: 'Logotipo oficial de TruckControl ERP',
  diagramImage: withBase('/assets/software/truckcontrol-erp-diagram.jpg'),
  diagramAlt:
    'Diagrama General de TruckControl ERP mostrando los módulos conectados alrededor del núcleo central',
  integrations: ['CONTPAQi Comercial', 'QuickBooks', 'Carta Porte', 'e-Manifest', 'C-TPAT'],
  modules: [
    'Business Intelligence y Big Data',
    'Apps (Chofer · Guardia · Tráfico · Gerencia)',
    'Tráfico y Rutas GPS',
    'Taller y Mantenimiento',
    'Inventario de Refacciones',
    'Costeo de Unidades',
    'Renta de Cajas y Yarda',
    'Compras y Almacén',
    'Clientes y Cuentas por Cobrar',
    'Bancos, Nóminas y Recursos Humanos',
    'Plataforma Web Clientes',
    'Facturación Electrónica',
    'Certificación C-TPAT',
    'Carta Porte y e-Manifest',
    'Reportes Ejecutivos',
  ],
};

export const PV_INTEGRA = {
  title: 'PVIntegra',
  subtitle: 'Esquema de digitalización y modernización en la nube para PyMEs',
  description:
    'Conecta todas tus sucursales en una sola plataforma cloud con entregas a domicilio geolocalizadas, autofacturación y control operativo en tiempo real — al nivel de grandes cadenas, pero accesible para PyMEs.',
  pillars: [
    {
      title: 'Modernización del servicio',
      text: 'Pedidos en línea y pagos digitales.',
    },
    {
      title: 'Entregas con geolocalización',
      text: 'Asignación GPS al repartidor cercano.',
    },
    {
      title: 'Control multi-sucursal en vivo',
      text: 'Ventas, inventario, cortes y mermas.',
    },
    {
      title: 'Beneficio directo para PyMEs',
      text: 'Bajo costo cloud sin servidores propios.',
    },
  ],
  cloudNodes: [
    { label: 'App Cliente', detail: 'GPS y seguimiento de pedido' },
    { label: 'App Repartidor', detail: 'Asignación automática e inventario' },
    { label: 'Web Cliente', detail: 'Auto Factura desde ticket' },
    { label: 'Tienda Móvil', detail: 'Catálogo y pagos digitales' },
    { label: 'Sucursales 1 · 2 · 3', detail: 'Cortes, ventas, merma y facturación' },
    { label: 'Toma de Pedidos', detail: 'Comanda digital y factura electrónica' },
  ],
};

export interface DivisionItem {
  id: 'infraestructura' | 'transporte' | 'punto-de-venta' | 'desarrollo-ia';
  index: string;
  href: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  tags: string[];
  ctaLabel: string;
  meta: string;
  contactService: string;
  hasVideo?: boolean;
}

export const DIVISIONS: DivisionItem[] = [
  {
    id: 'infraestructura',
    index: '01',
    href: '/infraestructura',
    navLabel: 'Infraestructura',
    eyebrow: 'Infraestructura TI Certificada',
    title: 'Redes, fibra, seguridad y nube',
    summary:
      'Diseño, instalación certificada Fluke Networks, CCTV Hikvision, control de acceso, energía y servidores on-prem o AWS.',
    tags: ['Cableado y fibra', 'CCTV y acceso', 'Servidores y AWS', 'REPSE · DC-3'],
    ctaLabel: 'Ver Infraestructura',
    meta: '8 partners',
    contactService: 'Conectividad, Fibra Óptica y Certificación Fluke',
    hasVideo: true,
  },
  {
    id: 'transporte',
    index: '02',
    href: '/transporte',
    navLabel: 'Transporte',
    eyebrow: 'ERP Autotransporte',
    title: 'TruckControl ERP',
    summary:
      'Ecosistema modular con más de 10 años en autotransporte binacional: tráfico GPS, taller, Carta Porte, e-Manifest y C-TPAT.',
    tags: ['Apps móviles', 'Carta Porte', 'e-Manifest', 'C-TPAT'],
    ctaLabel: 'Ver Transporte',
    meta: '+10 años',
    contactService: 'TruckControl ERP (Autotransporte)',
  },
  {
    id: 'punto-de-venta',
    index: '03',
    href: '/punto-de-venta',
    navLabel: 'Punto de Venta',
    eyebrow: 'Punto de Venta Cloud',
    title: 'PVIntegra Cloud',
    summary:
      'Digitalización multi-sucursal para PyMEs: POS táctil, inventario, entregas con GPS, autofacturación y cobranza en tiempo real.',
    tags: ['Multi-sucursal', 'POS táctil', 'Entregas GPS', 'Autofactura'],
    ctaLabel: 'Ver Punto de Venta',
    meta: 'Cloud',
    contactService: 'PVIntegra Cloud (PyMEs)',
  },
  {
    id: 'desarrollo-ia',
    index: '04',
    href: '/desarrollo-ia',
    navLabel: 'Desarrollo e IA',
    eyebrow: 'Software a la Medida e IA',
    title: 'Soluciones, integraciones y agentes',
    summary:
      'Aplicaciones web y móviles a la medida, integraciones de IA en tus ERPs/SQL y agentes autónomos 24/7 con seguimiento continuo.',
    tags: ['Soluciones IA', 'ERP y SQL', 'Agentes 24/7', 'Portales web'],
    ctaLabel: 'Ver Desarrollo e IA',
    meta: '3 ejes IA · A la medida',
    contactService: 'Integración con Agentes de IA',
  },
];

export const PROMO_VIDEO = {
  /**
   * Video comprimido para web (H.264, 1280×720, ~6.7 MB, faststart).
   * Enfocado en la división de Infraestructura TI — se muestra en /infraestructura.
   */
  src: withBase('/assets/video/infraestructura-promo.mp4'),
  poster: withBase('/assets/photos/infra-rack-panduit-hikvision.jpg'),
  title: 'Infraestructura TI Certificada — Integranet',
  eyebrow: 'Infraestructura',
  format: 'MP4 · 1:00',
  /** Panel editorial rotativo (cada 3s) que ocupa el lugar del reproductor mientras no hay video. */
  carouselIntervalMs: 3000,
  slides: [
    {
      src: withBase('/assets/photos/infra-rack-panduit-hikvision.jpg'),
      width: 1600,
      height: 1200,
      alt: 'Rack Panduit con cableado estructurado azul instalado por personal de Integranet',
      eyebrow: 'Trabajo en sitio · 01',
      title: 'Cableado estructurado Panduit y grabación Hikvision',
    },
    {
      src: withBase('/assets/photos/infra-fibra-charola-hd.jpg'),
      width: 1600,
      height: 1200,
      alt: 'Charola de fusión y empalme de fibra óptica realizada por Integranet',
      eyebrow: 'Fibra óptica · 02',
      title: 'Fusión, empalme y ordenamiento profesional de fibra óptica',
    },
    {
      src: withBase('/assets/photos/infra-fluke-versiv-pasa.jpg'),
      width: 1152,
      height: 864,
      alt: 'Equipo Fluke Networks Versiv 2 certificando enlaces con resultado aprobatorio',
      eyebrow: 'Certificación · 03',
      title: 'Validación de cada nodo con equipo Fluke Networks Versiv 2',
    },
    {
      src: withBase('/assets/photos/infra-cctv-monitoreo-hd.jpg'),
      width: 1152,
      height: 864,
      alt: 'Centro de monitoreo CCTV industrial implementado por Integranet',
      eyebrow: 'Seguridad electrónica · 04',
      title: 'Centros de monitoreo CCTV y videovigilancia empresarial',
    },
    {
      src: withBase('/assets/photos/infra-cableado-cat6-hd.jpg'),
      width: 1152,
      height: 864,
      alt: 'Peinado de cableado estructurado Cat6 con velcro Panduit en site empresarial',
      eyebrow: 'Redes empresariales · 05',
      title: 'Peinado y etiquetado Cat6 bajo estándares internacionales',
    },
    {
      src: withBase('/assets/photos/infra-enlaces-starlink.jpg'),
      width: 1152,
      height: 864,
      alt: 'Instalación de enlaces satelitales e inalámbricos en sitio por equipo de Integranet',
      eyebrow: 'Conectividad · 06',
      title: 'Enlaces satelitales e inalámbricos de alta disponibilidad',
    },
  ],
  still: {
    src: withBase('/assets/photos/infra-rack-panduit-hikvision.jpg'),
    alt: 'Rack Panduit con cableado estructurado azul instalado por personal de Integranet',
    eyebrow: 'Trabajo en sitio',
    title: 'Cableado estructurado certificado e instalado por nuestro equipo',
  },
};

export const ROLE_SOLUTIONS: RoleSolution[] = [
  {
    id: 'ti',
    role: 'Director de TI',
    fullTitle: 'Infraestructura auditable y cero cuellos de botella',
    pain: 'Redes inestables, documentación incompleta y proveedores que no certifican ni responden en emergencias.',
    solution:
      'Cableado estructurado y fibra óptica con certificación Fluke Networks, arquitectura híbrida AWS/On-Premise y soporte técnico especializado con respaldo de marcas líderes.',
    division: 'Infraestructura',
    tags: ['Fluke Networks', 'Panduit', 'AWS', 'Fortinet'],
  },
  {
    id: 'operaciones',
    role: 'Operaciones',
    fullTitle: 'Procesos conectados con software y agentes de IA',
    pain: 'Captura manual en hojas de cálculo, información aislada entre áreas y retrasos en la toma de decisiones.',
    solution:
      'Integramos agentes de IA y software a la medida que sincronizan tus datos operativos, automatizan seguimientos y liberan horas de tu equipo.',
    division: 'Desarrollo & IA',
    tags: ['Agentes IA', 'Software a Medida', 'APIs', 'Cloud'],
  },
  {
    id: 'seguridad',
    role: 'Seguridad',
    fullTitle: 'Control total de accesos y monitoreo 24/7',
    pain: 'Puntos ciegos en planta, accesos sin trazabilidad o caídas de energía que interrumpen la vigilancia.',
    solution:
      'Implementamos CCTV empresarial Hikvision (VASP Partner), controles de acceso, arcos detectores y respaldo eléctrico industrial.',
    division: 'Infraestructura',
    tags: ['Hikvision', 'Hik-Central', 'Control de Acceso', 'Energía'],
  },
  {
    id: 'direccion',
    role: 'Dirección General',
    fullTitle: 'Un solo socio tecnológico para crecer sin fricción',
    pain: 'Coordinar múltiples proveedores de redes, seguridad y desarrollo que se culpan entre sí cuando algo falla.',
    solution:
      'Integranet une Infraestructura certificada y Desarrollo con IA bajo una misma dirección técnica en Baja California, con más de 15 años de proyectos exitosos.',
    division: 'Integral',
    tags: ['Socio Integral', 'REPSE STPS', 'CANIETI', 'Enfoque Binacional'],
  },
];

export const CLIENTS: ClientLogo[] = [
  // Todos los 54 clientes reales intercalados (21 Infraestructura + 19 TruckControl con Plextyren + NOE + 14 PVIntegra)
  { name: 'Fender', sector: 'Manufactura', src: withBase('/assets/clients/fender.png'), isMonochromeWhite: true },
  { name: 'Tecma Group', sector: 'Logística y Transporte · TruckControl', src: withBase('/assets/clients/tecma.png'), isMonochromeWhite: true },
  { name: 'Comex', sector: 'Retail · PVIntegra', src: withBase('/assets/clients/comex.png'), isMonochromeWhite: true },
  { name: 'Hutchison Ports EIT', sector: 'Logística', src: withBase('/assets/clients/hutchison-ports.png'), isMonochromeWhite: true },
  { name: 'Transportes Santa Lucía', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/santa-lucia.png'), isMonochromeWhite: true },
  { name: 'El Mejor Pan de Tecate', sector: 'Alimentos · PVIntegra', src: withBase('/assets/clients/el-mejor-pan-tecate.png'), isMonochromeWhite: true },
  { name: 'Sempra Infrastructure', sector: 'Energía', src: withBase('/assets/clients/sempra-infrastructure.png'), isMonochromeWhite: true },
  { name: 'Carolina Trucking Inc.', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/carolina-trucking.png'), isMonochromeWhite: true },
  { name: 'Café la Churrería', sector: 'Alimentos · PVIntegra', src: withBase('/assets/clients/cafe-la-churreria.png'), isMonochromeWhite: true },
  { name: 'Crown', sector: 'Manufactura', src: withBase('/assets/clients/crown.png'), isMonochromeWhite: true },
  { name: 'DLR Autotransportes', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/dlr.png'), isMonochromeWhite: true },
  { name: 'Steel Materiales', sector: 'Construcción · PVIntegra', src: withBase('/assets/clients/steel-materiales.png'), isMonochromeWhite: true },
  { name: 'Seguros Confie', sector: 'Servicios', src: withBase('/assets/clients/seguros-confie.png'), isMonochromeWhite: true },
  { name: 'Duran Freight Corp', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/duran-freight.png'), isMonochromeWhite: true },
  { name: "D'Volada Café & Smoothies", sector: 'Alimentos · PVIntegra', src: withBase('/assets/clients/dvolada.png'), isMonochromeWhite: true },
  { name: 'Closure Systems International', sector: 'Manufactura', src: withBase('/assets/clients/closure-systems.png'), isMonochromeWhite: true },
  { name: 'In Ramírez Logistics', sector: 'Logística · TruckControl', src: withBase('/assets/clients/in-ramirez.png'), isMonochromeWhite: true },
  { name: 'AD Baños Portátiles', sector: 'Servicios · PVIntegra', src: withBase('/assets/clients/ad-banos-portatiles.png'), isMonochromeWhite: true },
  { name: 'Holiday Inn Express Ensenada', sector: 'Hospitalidad', src: withBase('/assets/clients/holiday-inn-express.png'), isMonochromeWhite: true },
  { name: 'Ensenada Transport Logistic', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/etl.png'), isMonochromeWhite: true },
  { name: 'Phone Center', sector: 'Retail · PVIntegra', src: withBase('/assets/clients/phone-center.png'), isMonochromeWhite: true },
  { name: 'The Shops at Landmark Tijuana', sector: 'Retail', src: withBase('/assets/clients/the-shops-landmark.png'), isMonochromeWhite: true },
  { name: 'BC Logistics', sector: 'Logística · TruckControl', src: withBase('/assets/clients/bcl.png'), isMonochromeWhite: true },
  { name: 'Pacífico Padel Club', sector: 'Entretenimiento · PVIntegra', src: withBase('/assets/clients/pacifico-padel-club.png'), isMonochromeWhite: true },
  { name: 'Universidad Xochicalco', sector: 'Educación', src: withBase('/assets/clients/universidad-xochicalco.png'), isMonochromeWhite: true },
  { name: 'ALPI Logistics', sector: 'Logística · TruckControl', src: withBase('/assets/clients/alpi.png'), isMonochromeWhite: true },
  { name: 'Bimba', sector: 'Comercio · PVIntegra', src: withBase('/assets/clients/bimba.png'), isMonochromeWhite: true },
  { name: 'Gobierno de Baja California', sector: 'Gobierno', src: withBase('/assets/clients/gobierno-bc.png'), isMonochromeWhite: true },
  { name: 'NexGen Transportation', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/nexgen.png'), isMonochromeWhite: true },
  { name: 'Camalu Produce', sector: 'Agroindustria · PVIntegra', src: withBase('/assets/clients/camalu-produce.png'), isMonochromeWhite: true },
  { name: 'Gobierno de Tecate', sector: 'Gobierno', src: withBase('/assets/clients/gobierno-tecate.png'), isMonochromeWhite: true },
  { name: 'LU Cargo Transportes', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/lu-cargo.png'), isMonochromeWhite: true },
  { name: 'El Trailero Taquería', sector: 'Alimentos · PVIntegra', src: withBase('/assets/clients/el-trailero-taqueria.png'), isMonochromeWhite: true },
  { name: 'Monte Xanic', sector: 'Vitivinícola', src: withBase('/assets/clients/monte-xanic.png'), isMonochromeWhite: true },
  { name: 'LTI Logistics Group', sector: 'Logística · TruckControl', src: withBase('/assets/clients/lti.png'), isMonochromeWhite: true },
  { name: 'Distribuidora JC', sector: 'Distribución · PVIntegra', src: withBase('/assets/clients/distribuidora-jc.png'), isMonochromeWhite: true },
  { name: 'Domecq', sector: 'Vitivinícola', src: withBase('/assets/clients/domecq.png'), isMonochromeWhite: true },
  { name: 'Loras Trucking', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/loras-trucking.png'), isMonochromeWhite: true },
  { name: 'Depósito Baja', sector: 'Bebidas · PVIntegra', src: withBase('/assets/clients/deposito-baja.png'), isMonochromeWhite: true },
  { name: 'Epione Medical & Business Tower', sector: 'Salud', src: withBase('/assets/clients/epione.png'), isMonochromeWhite: true },
  { name: 'Grupo H Transportes', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/grupo-h.png'), isMonochromeWhite: true },
  { name: "Mariela's Cake Shop", sector: 'Repostería · PVIntegra', src: withBase('/assets/clients/marielas-cake-shop.png'), isMonochromeWhite: true },
  { name: 'Sirona Medical Care Center', sector: 'Salud', src: withBase('/assets/clients/sirona.png'), isMonochromeWhite: true },
  { name: 'Transportes HARF', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/harf.png'), isMonochromeWhite: true },
  { name: 'Chirey Ensenada', sector: 'Automotriz', src: withBase('/assets/clients/chirey-ensenada.png'), isMonochromeWhite: true },
  { name: 'ABBA Logistic', sector: 'Logística y Almacenaje · TruckControl', src: withBase('/assets/clients/abba-logistic.png'), isMonochromeWhite: true },
  { name: 'Bodegas de Santo Tomás', sector: 'Vitivinícola', src: withBase('/assets/clients/bodegas-santo-tomas.png'), isMonochromeWhite: true },
  { name: 'Factory1', sector: 'Manufactura y Fulfillment · TruckControl', src: withBase('/assets/clients/factory1.png'), isMonochromeWhite: true },
  { name: 'Punta Morro Hotel', sector: 'Hospitalidad', src: withBase('/assets/clients/punta-morro.png'), isMonochromeWhite: true },
  { name: 'Plextyren', sector: 'Industria y Distribución · TruckControl', src: withBase('/assets/clients/plextyren.png'), isMonochromeWhite: true },
  { name: 'Number 1 Expedite (NOE)', sector: 'Logística Expedite · TruckControl', src: withBase('/assets/clients/noe.png'), isMonochromeWhite: true },
  { name: 'EM Manufacturing', sector: 'Manufactura', src: withBase('/assets/clients/em-manufacturing.png'), isMonochromeWhite: true },
  { name: 'Thor Urbana', sector: 'Desarrollo', src: withBase('/assets/clients/thor-urbana.png'), isMonochromeWhite: true },
  { name: 'Nissan Ensenada', sector: 'Automotriz', src: withBase('/assets/clients/nissan-ensenada.png'), isMonochromeWhite: true },
];

export const STATS = [
  { value: '15+', label: 'Años operando', detail: 'Desde 2010 en B.C.' },
  { value: `${CLIENTS.length}+`, label: 'Empresas y comercios', detail: 'Industria, transporte, retail, gobierno y PyMEs' },
  { value: '24/7', label: 'Seguimiento continuo', detail: 'Consultoría y soporte permanente' },
  { value: '100%', label: 'Redes certificadas', detail: 'Pruebas Fluke y garantía' },
];

export const TRUCKCONTROL_CLIENTS: { name: string; sector: string; src: string; width: number; height: number; darkTile?: boolean }[] = [
  { name: 'Tecma Group', sector: 'Shelter y Transporte', src: withBase('/assets/clients-truck/tecma.png'), width: 440, height: 136 },
  { name: 'Transportes Santa Lucía', sector: 'Carga Federal', src: withBase('/assets/clients-truck/santa-lucia.png'), width: 229, height: 200 },
  { name: 'Carolina Trucking Inc.', sector: 'Drayage Fronterizo', src: withBase('/assets/clients-truck/carolina-trucking.png'), width: 440, height: 160 },
  { name: 'DLR Autotransportes', sector: 'Autotransporte', src: withBase('/assets/clients-truck/dlr.png'), width: 440, height: 191 },
  { name: 'Duran Freight Corp', sector: 'Carga Binacional', src: withBase('/assets/clients-truck/duran-freight.png'), width: 330, height: 200 },
  { name: 'In Ramírez Logistics', sector: 'Logística', src: withBase('/assets/clients-truck/in-ramirez.png'), width: 306, height: 86, darkTile: true },
  { name: 'Ensenada Transport Logistic', sector: 'Transporte Refrigerado', src: withBase('/assets/clients-truck/etl.png'), width: 385, height: 200 },
  { name: 'BC Logistics', sector: 'C-TPAT / OEA', src: withBase('/assets/clients-truck/bcl.png'), width: 440, height: 160 },
  { name: 'ALPI Logistics', sector: 'Logística Binacional', src: withBase('/assets/clients-truck/alpi.png'), width: 302, height: 200 },
  { name: 'NexGen Transportation', sector: 'Drayage y Patios', src: withBase('/assets/clients-truck/nexgen.png'), width: 440, height: 145 },
  { name: 'LU Cargo Transportes', sector: 'Carga Terrestre', src: withBase('/assets/clients-truck/lu-cargo.png'), width: 440, height: 124 },
  { name: 'LTI Logistics Group', sector: 'Comercio Exterior', src: withBase('/assets/clients-truck/lti.png'), width: 440, height: 128 },
  { name: 'Loras Trucking', sector: 'Autotransporte', src: withBase('/assets/clients-truck/loras-trucking.png'), width: 200, height: 200 },
  { name: 'Grupo H Transportes', sector: 'Contenedores', src: withBase('/assets/clients-truck/grupo-h.png'), width: 440, height: 129 },
  { name: 'Transportes HARF', sector: 'Carga Especializada', src: withBase('/assets/clients-truck/harf.png'), width: 440, height: 89 },
  { name: 'ABBA Logistic', sector: 'Almacenaje y Carga', src: withBase('/assets/clients-truck/abba-logistic.png'), width: 440, height: 179 },
  { name: 'Factory1', sector: 'Fulfillment', src: withBase('/assets/clients-truck/factory1.png'), width: 440, height: 110, darkTile: true },
  { name: 'Number 1 Expedite (NOE)', sector: 'Logística Expedite', src: withBase('/assets/clients-truck/noe.png'), width: 440, height: 168, darkTile: true },
];

export const PV_INTEGRA_CLIENTS: { name: string; sector: string; src: string; width: number; height: number; darkTile?: boolean }[] = [
  { name: 'Comex', sector: 'Retail', src: withBase('/assets/clients-pv/comex.png'), width: 320, height: 114 },
  { name: 'El Mejor Pan de Tecate', sector: 'Panadería', src: withBase('/assets/clients-pv/el-mejor-pan-tecate.png'), width: 320, height: 95 },
  { name: 'Café la Churrería', sector: 'Alimentos', src: withBase('/assets/clients-pv/cafe-la-churreria.png'), width: 320, height: 168 },
  { name: 'Steel Materiales', sector: 'Construcción', src: withBase('/assets/clients-pv/steel-materiales.png'), width: 320, height: 121 },
  { name: "D'Volada Café & Smoothies", sector: 'Bebidas', src: withBase('/assets/clients-pv/dvolada.png'), width: 220, height: 220, darkTile: true },
  { name: 'AD Baños Portátiles', sector: 'Servicios', src: withBase('/assets/clients-pv/ad-banos-portatiles.png'), width: 282, height: 220 },
  { name: 'Phone Center', sector: 'Tecnología', src: withBase('/assets/clients-pv/phone-center.png'), width: 220, height: 220, darkTile: true },
  { name: 'Pacífico Padel Club', sector: 'Deportes', src: withBase('/assets/clients-pv/pacifico-padel-club.png'), width: 218, height: 220 },
  { name: 'Bimba', sector: 'Comercio', src: withBase('/assets/clients-pv/bimba.png'), width: 182, height: 220 },
  { name: 'Camalu Produce', sector: 'Agroindustria', src: withBase('/assets/clients-pv/camalu-produce.png'), width: 320, height: 211 },
  { name: 'El Trailero Taquería', sector: 'Restaurantes', src: withBase('/assets/clients-pv/el-trailero-taqueria.png'), width: 320, height: 132 },
  { name: 'Distribuidora JC', sector: 'Distribución', src: withBase('/assets/clients-pv/distribuidora-jc.png'), width: 265, height: 220 },
  { name: 'Depósito Baja', sector: 'Bebidas', src: withBase('/assets/clients-pv/deposito-baja.png'), width: 212, height: 220 },
  { name: "Mariela's Cake Shop", sector: 'Repostería', src: withBase('/assets/clients-pv/marielas-cake-shop.png'), width: 172, height: 220 },
];

export const PARTNERS: PartnerLogo[] = [
  { name: 'Hikvision', role: 'VASP Partner & Hik-Central', src: withBase('/assets/partners/hikvision.png'), width: 240, height: 217, isMonochromeWhite: false },
  { name: 'Cisco', role: 'Redes y Seguridad', src: withBase('/assets/partners/cisco.png'), width: 210, height: 204, isMonochromeWhite: true },
  { name: 'Panduit', role: 'Infraestructura Certificada', src: withBase('/assets/partners/panduit.png'), width: 240, height: 71, isMonochromeWhite: true },
  { name: 'AWS', role: 'Cloud Infrastructure', src: withBase('/assets/partners/aws.png'), width: 160, height: 96, isMonochromeWhite: true },
  { name: 'UniFi', role: 'UFSP & UEWA Certified', src: withBase('/assets/partners/unifi.png'), width: 120, height: 120, isMonochromeWhite: true },
  { name: 'Fortinet', role: 'Ciberseguridad', src: withBase('/assets/partners/fortinet.png'), width: 240, height: 66, isMonochromeWhite: false },
  { name: 'Dell Technologies', role: 'Servidores y Cómputo', src: withBase('/assets/partners/dell.png'), width: 150, height: 44, isMonochromeWhite: true },
  { name: 'Lenovo', role: 'Cómputo Empresarial', src: withBase('/assets/partners/lenovo.png'), width: 160, height: 54, isMonochromeWhite: false, hasColorBg: true },
];

export const INDUSTRIES = [
  {
    name: 'Retail y Logística',
    description: 'Tiendas físicas, cadenas comerciales y centros logísticos con conectividad segura y alta disponibilidad.',
  },
  {
    name: 'Manufactura e Industria',
    description: 'Redes robustas (IT / OT), automatización y seguridad electrónica para procesos productivos críticos.',
  },
  {
    name: 'Educación',
    description: 'Conectividad WiFi de alta densidad y seguridad digital para campus y entornos de aprendizaje.',
  },
  {
    name: 'Salud',
    description: 'Infraestructura tecnológica confiable y software para operaciones médicas de alta disponibilidad.',
  },
  {
    name: 'Gobierno',
    description: 'Soluciones seguras, auditables y confiables para la operación eficiente de servicios públicos.',
  },
  {
    name: 'Hospitalidad y Vitivinícola',
    description: 'Experiencia probada en hoteles, resorts y bodegas emblemáticas de Ensenada y Valle de Guadalupe.',
  },
];

export const CERTIFICATIONS = [
  'CI Baja · Centro de Innovación del Estado',
  'CANIETI Noroeste · Mesa directiva',
  'Programa TALENTO BC',
  'Hikvision VASP Partner & Hik-Central',
  'UniFi UFSP & UEWA',
  'Partners: Cisco · Dell · Fortinet · Panduit · AWS · Lenovo',
  'Registro REPSE · STPS',
  'Certificaciones DC3 · Alturas y plataformas',
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Diagnóstico y Discovery',
    description: 'Levantamiento en sitio o sesión técnica para entender tu operación, riesgos actuales y objetivos de negocio.',
  },
  {
    step: '02',
    title: 'Arquitectura y Propuesta',
    description: 'Diseño técnico claro en infraestructura o software/IA con alcance, tiempos y presupuesto transparente.',
  },
  {
    step: '03',
    title: 'Implementación Certificada',
    description: 'Ejecución por personal certificado (REPSE, DC3) con pruebas de desempeño Fluke o entregas iterativas de software.',
  },
  {
    step: '04',
    title: 'Integración IA y Puesta en Marcha',
    description: 'Conectamos tus sistemas, automatizamos flujos y validamos la operación junto con tu equipo.',
  },
  {
    step: '05',
    title: 'Soporte y Evolución Continua',
    description: 'Acompañamiento preventivo, monitoreo y mejora continua para garantizar la continuidad de tu negocio.',
  },
];

export const OFFICE_GALLERY: OfficePhoto[] = [
  {
    src: withBase('/assets/photos/office-exterior.jpg'),
    width: 1600,
    height: 963,
    title: 'Oficinas Integranet · Ensenada',
    caption: 'Isla Santa Catalina 198, Nueva Ensenada, B.C.',
    isPlaceholder: false,
  },
  {
    src: withBase('/assets/photos/team-aniversario.jpg'),
    width: 1600,
    height: 900,
    title: 'Nuestro Equipo · 15 Aniversario',
    caption: 'Ingenieros, técnicos certificados y especialistas en desarrollo.',
    isPlaceholder: false,
  },
];

export const INFRA_GALLERY = [
  {
    src: withBase('/assets/photos/infra-fibra-charola-hd.jpg'),
    width: 1600,
    height: 1200,
    title: 'Fusión y empalme',
    tag: 'Fibra óptica',
  },
  {
    src: withBase('/assets/photos/infra-fluke-versiv-pasa.jpg'),
    width: 1152,
    height: 864,
    title: 'Fluke Versiv 2',
    tag: 'Certificación',
  },
  {
    src: withBase('/assets/photos/infra-cableado-cat6-hd.jpg'),
    width: 1152,
    height: 864,
    title: 'Peinado Panduit',
    tag: 'Cableado Cat6',
  },
  {
    src: withBase('/assets/photos/infra-acceso-hikvision.jpg'),
    width: 400,
    height: 391,
    title: 'Accesos Hikvision',
    tag: 'Control de acceso',
  },
  {
    src: withBase('/assets/photos/infra-enlaces-starlink.jpg'),
    width: 1152,
    height: 864,
    title: 'Enlaces Starlink',
    tag: 'Conectividad',
  },
  {
    src: withBase('/assets/photos/infra-cuadrilla-campo.jpg'),
    width: 420,
    height: 560,
    title: 'Cuadrilla certificada',
    tag: 'Trabajo en sitio',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: '¿En qué zonas operan y atienden proyectos?',
    answer:
      'Nuestra base está en Ensenada, Baja California, y atendemos proyectos en todo el estado (Tijuana, Tecate, Mexicali, Rosarito, Valle de Guadalupe) con visión binacional en la frontera norte.',
  },
  {
    id: 'faq-2',
    category: 'Infraestructura',
    question: '¿Entregan certificación de las redes y fibra óptica?',
    answer:
      'Sí. Validamos el desempeño de cada nodo y enlace con equipos de certificación Fluke Networks para garantizar calidad, seguridad y garantía de la instalación.',
  },
  {
    id: 'faq-3',
    category: 'Infraestructura',
    question: '¿Cuentan con REPSE y certificaciones para trabajar en planta?',
    answer:
      'Sí. Contamos con registro REPSE STPS, certificaciones DC3 para trabajos en alturas y plataformas de elevación, además de alianzas oficiales con Hikvision, Panduit, Cisco, Fortinet, UniFi, Dell, Lenovo y AWS.',
  },
  {
    id: 'faq-4',
    category: 'Desarrollo & IA',
    question: '¿Qué tipo de agentes de IA pueden integrar en mi empresa?',
    answer:
      'Integramos agentes de atención y ventas 24/7 (web y WhatsApp), asistentes internos para consulta de procesos/documentos y automatizaciones conectadas directamente a tu ERP, CRM o base de datos.',
  },
  {
    id: 'faq-5',
    category: 'Desarrollo & IA',
    question: '¿Pueden desarrollar software a la medida que se conecte con nuestros sistemas actuales?',
    answer:
      'Sí. Diseñamos aplicaciones web, APIs e integraciones a la medida respetando tu infraestructura actual (on-premise o nube) y tus requerimientos de seguridad.',
  },
  {
    id: 'faq-6',
    category: 'Soporte',
    question: '¿Ofrecen soporte técnico continuo y mantenimiento?',
    answer:
      'Sí. Contamos con esquemas de soporte técnico especializado, mantenimiento preventivo de redes/equipos y consultoría TI para asegurar la continuidad operativa de tu negocio.',
  },
];
