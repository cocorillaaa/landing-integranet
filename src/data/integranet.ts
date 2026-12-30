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
    'Desde agosto de 2010 en Ensenada, Baja California, resolvemos la problemática tecnológica de tu empresa: diagnosticamos, diseñamos la solución, implementamos y brindamos seguimiento y consultoría permanente en infraestructura, software ERP/POS y agentes de IA.',
  vision:
    'Aspiramos a ser la empresa insignia en tecnología en la frontera norte, ofreciendo servicios de manera binacional y soluciones integrales de última generación en infraestructura y software.',
  mission:
    'Liderar la innovación tecnológica ofreciendo soluciones avanzadas en infraestructura física y en la nube, elevando la competitividad, seguridad y eficiencia operativa de nuestros clientes.',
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
    title: 'Resolvemos la problemática',
    summary:
      'Diagnóstico técnico y operativo para detectar cuellos de botella, riesgos de continuidad y oportunidades de automatización reales.',
  },
  {
    step: '02',
    title: 'Diseñamos la solución',
    summary:
      'Arquitectura a la medida integrando infraestructura certificada, ERP/POS o agentes de IA alineados a tus objetivos de negocio.',
  },
  {
    step: '03',
    title: 'Implementamos con rigor',
    summary:
      'Ejecución en sitio o nube con personal certificado (Fluke, REPSE, DC3), pruebas de desempeño y capacitación directa a tu equipo.',
  },
  {
    step: '04',
    title: 'Seguimiento y consultoría permanente',
    summary:
      'Acompañamiento continuo, monitoreo preventivo, soporte proactivo y asesoría estratégica para que la tecnología evolucione contigo.',
  },
];

export const INFRASTRUCTURE_AREAS: InfraArea[] = [
  {
    id: 'conectividad',
    index: '01',
    shortTitle: 'Conectividad y Fibra',
    title: 'Conectividad, Redes y Fibra Óptica',
    tagline: 'Enlaces estables, cableado estructurado certificado y cobertura empresarial sin puntos muertos.',
    description:
      'Diseñamos, instalamos y certificamos redes de voz, datos y fibra óptica bajo estándares internacionales. Cada enlace se entrega validado con pruebas Fluke Networks para garantizar continuidad y larga vida útil.',
    services: [
      'Proyectos integrales de voz, datos y CCTV',
      'Fusión, tendido y certificación de fibra óptica',
      'Certificación y mantenimiento de cableado estructurado',
      'Redes inalámbricas empresariales y soluciones WiFi (UniFi / Cisco)',
      'Telefonía IP y comunicaciones unificadas',
    ],
    partners: ['Panduit', 'Cisco', 'UniFi'],
    image: withBase('/assets/photos/infra-rack-panduit-hikvision.jpg'),
    imageAlt: 'Rack Panduit con cableado estructurado Cat6 etiquetado y equipo Hikvision instalado por Integranet',
    metric: { value: 'Fluke', label: 'Certificación en cada nodo' },
  },
  {
    id: 'seguridad-energia',
    index: '02',
    shortTitle: 'Seguridad y Automatización',
    title: 'Seguridad Electrónica, Energía y Automatización',
    tagline: 'Protección perimetral inteligente, respaldo eléctrico y conectividad industrial IT/OT.',
    description:
      'Protegemos instalaciones críticas, plantas de manufactura y complejos corporativos combinando videovigilancia avanzada, controles de acceso, energía confiable y automatización industrial.',
    services: [
      'CCTV empresarial y centros de monitoreo (Hik-Central)',
      'Controles de acceso y arcos detectores de metales',
      'Soluciones de energía y respaldo eléctrico',
      'Automatización industrial y convergencia IT / OT',
    ],
    partners: ['Hikvision', 'Fortinet'],
    image: withBase('/assets/photos/infra-cctv-monitoreo-hd.jpg'),
    imageAlt: 'Centro de monitoreo CCTV industrial con pantallas de videovigilancia implementado por Integranet',
    metric: { value: 'VASP', label: 'Partner certificado Hikvision' },
  },
  {
    id: 'servidores-soporte',
    index: '03',
    shortTitle: 'Servidores, Nube y Soporte',
    title: 'Servidores, Nube y Soporte TI Especializado',
    tagline: 'Cómputo escalable on-premise y cloud con acompañamiento técnico continuo.',
    description:
      'Consolidamos la operación tecnológica de tu empresa desde el centro de datos físico hasta la nube pública, sumando licenciamiento oficial, arrendamiento de equipo y consultoría TI preventiva y correctiva.',
    services: [
      'Servidores On-Premise y arquitectura en la Nube (AWS)',
      'Licenciamiento de software empresarial',
      'Arrendamiento y venta de equipo de cómputo',
      'Soporte técnico especializado y consultoría TI',
    ],
    partners: ['AWS', 'Dell Technologies', 'Lenovo', 'Fortinet'],
    image: withBase('/assets/photos/infra-rack-team.jpg'),
    imageAlt: 'Equipo técnico de Integranet configurando servidores en rack empresarial',
    metric: { value: '24/7', label: 'Continuidad operativa' },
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
  },
  {
    id: 'software-ia',
    index: '03',
    badge: 'MEDIDA + AGENTES IA',
    title: 'Desarrollos a la Medida e IA',
    description:
      'Creamos software empresarial específico para tu operación e integramos inteligencia artificial en tus procesos, ERPs, CRMs, WhatsApp y bases de datos.',
    highlights: [
      'Soluciones con IA diseñadas a la medida de tu negocio',
      'Integración de IA en procesos, ERPs, CRMs y bases SQL',
      'Creación y gestión de agentes autónomos 24/7',
      'Aplicaciones web, portales corporativos, APIs y DBA',
    ],
  },
];

export const AI_PILLARS = [
  {
    index: '01',
    title: 'Soluciones con IA',
    description:
      'Aplicaciones, asistentes y herramientas potenciadas con inteligencia artificial diseñadas a la medida de los retos de tu negocio.',
    icon: 'spark' as const,
  },
  {
    index: '02',
    title: 'Integración de IA en procesos',
    description:
      'Conectamos inteligencia artificial directamente a tus ERPs, CRMs, bases de datos SQL, flujos internos y canales como WhatsApp.',
    icon: 'workflow' as const,
  },
  {
    index: '03',
    title: 'Creación y gestión de agentes',
    description:
      'Diseño, despliegue, monitoreo y mejora continua de agentes autónomos 24/7 para atención, ventas y operación empresarial.',
    icon: 'agent' as const,
  },
];

export const TRUCKCONTROL_ERP = {
  title: 'TruckControl ERP',
  subtitle: 'Ecosistema integral para autotransporte de carga',
  experience: 'Más de 10 años de experiencia automatizando flotas y logística binacional.',
  logo: withBase('/assets/software/truckcontrol-logo.png'),
  logoAlt: 'Logotipo oficial de TruckControl ERP',
  diagramImage: withBase('/assets/software/truckcontrol-erp-diagram.jpg'),
  diagramAlt:
    'Diagrama General de TruckControl ERP mostrando los 17 módulos conectados alrededor del núcleo central',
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
      text: 'Pedidos en línea, pagos digitales inmediatos y experiencia profesional que diferencia tu negocio.',
    },
    {
      title: 'Entregas con geolocalización',
      text: 'El cliente comparte ubicación exacta, el sistema asigna al repartidor más cercano y envía seguimiento.',
    },
    {
      title: 'Control multi-sucursal en vivo',
      text: 'Inventarios en línea, ventas por sucursal, cortes de caja digitales, mermas y KPIs desde cualquier lugar.',
    },
    {
      title: 'Beneficio directo para PyMEs',
      text: 'Bajo costo en nube sin infraestructura cara; más ingresos, menos logística manual y mayor recompra.',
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

export const PROMO_VIDEO = {
  /** Adjuntar aquí la ruta pública del archivo final (ej. withBase('/assets/video/integranet-promo.mp4')) cuando esté listo. */
  src: '',
  poster: withBase('/assets/photos/hero-abstract-blue.jpg'),
  title: 'Video promocional corporativo Integranet 2026',
  statusLabel: 'En producción con IA · Espacio listo para adjuntar MP4',
  caption:
    'Espacio reservado para el video promocional de presentación que resume nuestras divisiones de Infraestructura, Software (TruckControl & PVIntegra) y Agentes de IA.',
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
  // Selección curada: 8 clientes de mayor impacto por cada división (24 totales intercalados)
  // Ronda 1
  { name: 'Fender', sector: 'Manufactura · Infraestructura', src: withBase('/assets/clients/fender.png'), isMonochromeWhite: true },
  { name: 'Tecma Group', sector: 'Logística y Transporte · TruckControl', src: withBase('/assets/clients/tecma.png'), isMonochromeWhite: true },
  { name: 'Comex', sector: 'Retail · PVIntegra', src: withBase('/assets/clients/comex.png'), isMonochromeWhite: true },
  // Ronda 2
  { name: 'Sempra Infrastructure', sector: 'Energía · Infraestructura', src: withBase('/assets/clients/sempra-infrastructure.png'), isMonochromeWhite: true },
  { name: 'Transportes Santa Lucía', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/santa-lucia.png'), isMonochromeWhite: true },
  { name: 'El Mejor Pan de Tecate', sector: 'Alimentos · PVIntegra', src: withBase('/assets/clients/el-mejor-pan-tecate.png'), isMonochromeWhite: true },
  // Ronda 3
  { name: 'Hutchison Ports EIT', sector: 'Logística Portuaria · Infraestructura', src: withBase('/assets/clients/hutchison-ports.png'), isMonochromeWhite: true },
  { name: 'Duran Freight Corp', sector: 'Carga Binacional · TruckControl', src: withBase('/assets/clients/duran-freight.png'), isMonochromeWhite: true },
  { name: "D'Volada Café & Smoothies", sector: 'Bebidas · PVIntegra', src: withBase('/assets/clients/dvolada.png'), isMonochromeWhite: true },
  // Ronda 4
  { name: 'Crown', sector: 'Manufactura · Infraestructura', src: withBase('/assets/clients/crown.png'), isMonochromeWhite: true },
  { name: 'DLR Autotransportes', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/dlr.png'), isMonochromeWhite: true },
  { name: 'El Trailero Taquería', sector: 'Restaurantes · PVIntegra', src: withBase('/assets/clients/el-trailero-taqueria.png'), isMonochromeWhite: true },
  // Ronda 5
  { name: 'Nissan Ensenada', sector: 'Automotriz · Infraestructura', src: withBase('/assets/clients/nissan-ensenada.png'), isMonochromeWhite: true },
  { name: 'BC Logistics', sector: 'C-TPAT / OEA · TruckControl', src: withBase('/assets/clients/bcl.png'), isMonochromeWhite: true },
  { name: 'Café la Churrería', sector: 'Alimentos · PVIntegra', src: withBase('/assets/clients/cafe-la-churreria.png'), isMonochromeWhite: true },
  // Ronda 6
  { name: 'Gobierno de Baja California', sector: 'Gobierno · Infraestructura', src: withBase('/assets/clients/gobierno-bc.png'), isMonochromeWhite: true },
  { name: 'LTI Logistics Group', sector: '3PL Multimodal · TruckControl', src: withBase('/assets/clients/lti.png'), isMonochromeWhite: true },
  { name: 'Pacífico Padel Club', sector: 'Deportes · PVIntegra', src: withBase('/assets/clients/pacifico-padel-club.png'), isMonochromeWhite: true },
  // Ronda 7
  { name: 'Universidad Xochicalco', sector: 'Educación · Infraestructura', src: withBase('/assets/clients/universidad-xochicalco.png'), isMonochromeWhite: true },
  { name: 'NexGen Transportation', sector: 'Drayage · TruckControl', src: withBase('/assets/clients/nexgen.png'), isMonochromeWhite: true },
  { name: "Mariela's Cake Shop", sector: 'Repostería · PVIntegra', src: withBase('/assets/clients/marielas-cake-shop.png'), isMonochromeWhite: true },
  // Ronda 8
  { name: 'Monte Xanic', sector: 'Vitivinícola · Infraestructura', src: withBase('/assets/clients/monte-xanic.png'), isMonochromeWhite: true },
  { name: 'In Ramírez Logistics', sector: 'Logística · TruckControl', src: withBase('/assets/clients/in-ramirez.png'), isMonochromeWhite: true },
  { name: 'Phone Center', sector: 'Retail Tecnología · PVIntegra', src: withBase('/assets/clients/phone-center.png'), isMonochromeWhite: true },
];

export const STATS = [
  { value: '15+', label: 'Años operando', detail: 'Desde 2010 en B.C.' },
  { value: '50+', label: 'Empresas y comercios', detail: 'Infraestructura, transporte, retail y gobierno' },
  { value: '24/7', label: 'Seguimiento continuo', detail: 'Consultoría y soporte permanente' },
  { value: '100%', label: 'Redes certificadas', detail: 'Pruebas Fluke y garantía' },
];

export const TRUCKCONTROL_CLIENTS: { name: string; sector: string; src: string; darkTile?: boolean }[] = [
  { name: 'Tecma Group', sector: 'Shelter y Transporte', src: withBase('/assets/clients-truck/tecma.png') },
  { name: 'Transportes Santa Lucía', sector: 'Carga Federal', src: withBase('/assets/clients-truck/santa-lucia.png') },
  { name: 'Duran Freight Corp', sector: 'Carga Binacional', src: withBase('/assets/clients-truck/duran-freight.png') },
  { name: 'DLR Autotransportes', sector: 'Autotransporte', src: withBase('/assets/clients-truck/dlr.png') },
  { name: 'BC Logistics', sector: 'C-TPAT / OEA', src: withBase('/assets/clients-truck/bcl.png') },
  { name: 'LTI Logistics Group', sector: '3PL Multimodal', src: withBase('/assets/clients-truck/lti.png') },
  { name: 'NexGen Transportation', sector: 'Drayage y Patios', src: withBase('/assets/clients-truck/nexgen.png') },
  { name: 'In Ramírez Logistics', sector: 'Logística desde 1965', src: withBase('/assets/clients-truck/in-ramirez.png'), darkTile: true },
];

export const PV_INTEGRA_CLIENTS: { name: string; sector: string; src: string; darkTile?: boolean }[] = [
  { name: 'Comex', sector: 'Retail Nacional', src: withBase('/assets/clients-pv/comex.png') },
  { name: 'El Mejor Pan de Tecate', sector: 'Panadería desde 1969', src: withBase('/assets/clients-pv/el-mejor-pan-tecate.png') },
  { name: "D'Volada Café & Smoothies", sector: 'Cadena Multi-sucursal', src: withBase('/assets/clients-pv/dvolada.png'), darkTile: true },
  { name: 'El Trailero Taquería', sector: 'Restaurantes desde 1992', src: withBase('/assets/clients-pv/el-trailero-taqueria.png') },
  { name: 'Café la Churrería', sector: 'Alimentos', src: withBase('/assets/clients-pv/cafe-la-churreria.png') },
  { name: 'Pacífico Padel Club', sector: 'Club Deportivo', src: withBase('/assets/clients-pv/pacifico-padel-club.png') },
  { name: "Mariela's Cake Shop", sector: 'Repostería', src: withBase('/assets/clients-pv/marielas-cake-shop.png') },
  { name: 'Phone Center', sector: 'Tecnología y Telefonía', src: withBase('/assets/clients-pv/phone-center.png'), darkTile: true },
];

export const PARTNERS: PartnerLogo[] = [
  { name: 'Hikvision', role: 'VASP Partner & Hik-Central', src: withBase('/assets/partners/hikvision.png'), isMonochromeWhite: false },
  { name: 'Cisco', role: 'Partner Oficial', src: withBase('/assets/partners/cisco.png'), isMonochromeWhite: true },
  { name: 'Panduit', role: 'Infraestructura Certificada', src: withBase('/assets/partners/panduit.png'), isMonochromeWhite: true },
  { name: 'AWS', role: 'Cloud Infrastructure', src: withBase('/assets/partners/aws.png'), isMonochromeWhite: true },
  { name: 'UniFi', role: 'UFSP & UEWA Certified', src: withBase('/assets/partners/unifi.png'), isMonochromeWhite: true },
  { name: 'Fortinet', role: 'Ciberseguridad', src: withBase('/assets/partners/fortinet.png'), isMonochromeWhite: false },
  { name: 'Dell Technologies', role: 'Authorized Distributor', src: withBase('/assets/partners/dell.png'), isMonochromeWhite: true },
  { name: 'Lenovo', role: 'Partner Hardware', src: withBase('/assets/partners/lenovo.png'), isMonochromeWhite: false, hasColorBg: true },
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
  'Miembro de la red CI Baja — reconocidos como Centro de Innovación del Estado',
  'Miembro de CANIETI Noroeste y parte de la mesa directiva',
  'Miembro del programa TALENTO BC',
  'HIKVISION VASP Partner & Certificación HIK-CENTRAL',
  'UniFi Full Stack Professional (UFSP) y UEWA',
  'Partner oficial: Cisco, Dell, Fortinet, Panduit, AWS y Lenovo',
  'Registro REPSE ante la STPS',
  'Certificaciones DC3: trabajos en alturas y plataformas de elevación',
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
    title: 'Oficinas Integranet · Ensenada',
    caption: 'Isla Santa Catalina 198, Nueva Ensenada, B.C.',
    isPlaceholder: false,
  },
  {
    src: withBase('/assets/photos/team-aniversario.jpg'),
    title: 'Nuestro Equipo · 15 Aniversario',
    caption: 'Ingenieros, técnicos certificados y especialistas en desarrollo.',
    isPlaceholder: false,
  },
  {
    src: withBase('/assets/placeholders/office-interior-collab.jpg'),
    title: 'Sala de Ingeniería (Referencia visual)',
    caption: 'Imagen temporal — se reemplazará por fotografías reales de interiores.',
    isPlaceholder: true,
  },
];

export const INFRA_GALLERY = [
  {
    src: withBase('/assets/photos/infra-fibra-charola-hd.jpg'),
    title: 'Fusión y Empalme de Fibra Óptica',
    tag: 'Fibra Óptica',
  },
  {
    src: withBase('/assets/photos/infra-fluke-versiv-pasa.jpg'),
    title: 'Certificación Fluke Networks Versiv 2',
    tag: 'Certificación',
  },
  {
    src: withBase('/assets/photos/infra-cableado-cat6-hd.jpg'),
    title: 'Peinado Cat6 con Velcro Panduit',
    tag: 'Cableado Estructurado',
  },
  {
    src: withBase('/assets/photos/infra-cctv-monitoreo-hd.jpg'),
    title: 'Centro de Monitoreo CCTV Industrial',
    tag: 'CCTV',
  },
  {
    src: withBase('/assets/photos/infra-rack-panduit-hikvision.jpg'),
    title: 'Site Panduit y Grabación Hikvision',
    tag: 'Seguridad y Red',
  },
  {
    src: withBase('/assets/photos/infra-enlaces-starlink.jpg'),
    title: 'Enlaces Satelitales e Inalámbricos',
    tag: 'Conectividad',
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

export const LANDING_VARIANTS = [
  {
    num: 11,
    slug: withBase('/landing-piloto'),
    name: 'Landing Piloto · Corporativo 2026',
    subtitle: 'Fondos PDF 2026 + Flujo Interactivo Vertical · Plus Jakarta + IBM Plex',
    motionLabel: 'Palabras enmascaradas en diagonal + Flujo vertical interactivo',
    description:
      'Propuesta fiel a la presentación 2026: trama triangular oscura, arte azul wireframe del PDF, canvas interactivo vertical en azul Integranet junto a los pilares de Software e IA, video promocional y ERP desde el primer pantallazo.',
    swatches: ['#0D111A', '#131C2B', '#4E6981', '#A0C9EE'],
  },
  {
    num: 12,
    slug: withBase('/landing-softtek'),
    name: 'Arquitectura Softtek · Corporativo 2026',
    subtitle: 'Estructura Softtek + Identidad PDF 2026 · Plus Jakarta + Inter',
    motionLabel: 'Hero asimétrico + Casos en píldora + Ecuación SVG animada',
    description:
      'Rediseño ejecutivo de alto impacto inspirado en Softtek: píldora flotante, hero carrusel escultórico, casos reales en máscara píldora, KPIs animados, tarjetas de industrias con cintas 3D azules, ecuación SVG de doble anillo y footer redondeado.',
    swatches: ['#0D111A', '#003463', '#4E6981', '#ECEFF6'],
  },
];
