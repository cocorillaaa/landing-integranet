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
    image: withBase('/assets/photos/infra-fluke-panduit.jpg'),
    imageAlt: 'Certificación de rack Panduit y pruebas de desempeño con equipo Fluke Networks',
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
    image: withBase('/assets/photos/infra-acceso-hikvision.jpg'),
    imageAlt: 'Instalación de control de acceso y arco detector Hikvision por personal de Integranet',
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
      'Creamos software empresarial específico para tu operación e integramos agentes de inteligencia artificial conectados a tus ERPs, CRMs, WhatsApp y bases de datos.',
    highlights: [
      'Agentes de IA 24/7 para atención, ventas y automatización interna',
      'Aplicaciones web, portales corporativos, APIs y microservicios',
      'Conexión segura con SQL, ERPs existentes y flujos de WhatsApp',
      'Administración de bases de datos y Cloud Management (DBA)',
    ],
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
  { name: 'Fender', sector: 'Manufactura', src: withBase('/assets/clients/fender.png'), isMonochromeWhite: true },
  { name: 'Hutchison Ports EIT', sector: 'Logística', src: withBase('/assets/clients/hutchison-ports.png'), isMonochromeWhite: true },
  { name: 'Sempra Infrastructure', sector: 'Energía', src: withBase('/assets/clients/sempra-infrastructure.png'), isMonochromeWhite: true },
  { name: 'Crown', sector: 'Manufactura', src: withBase('/assets/clients/crown.png'), isMonochromeWhite: true },
  { name: 'Seguros Confie', sector: 'Servicios', src: withBase('/assets/clients/seguros-confie.png'), isMonochromeWhite: true },
  { name: 'Closure Systems International', sector: 'Manufactura', src: withBase('/assets/clients/closure-systems.png'), isMonochromeWhite: true },
  { name: 'Holiday Inn Express Ensenada', sector: 'Hospitalidad', src: withBase('/assets/clients/holiday-inn-express.png'), isMonochromeWhite: true },
  { name: 'The Shops at Landmark Tijuana', sector: 'Retail', src: withBase('/assets/clients/the-shops-landmark.png'), isMonochromeWhite: true },
  { name: 'Universidad Xochicalco', sector: 'Educación', src: withBase('/assets/clients/universidad-xochicalco.png'), isMonochromeWhite: true },
  { name: 'Gobierno de Baja California', sector: 'Gobierno', src: withBase('/assets/clients/gobierno-bc.png'), isMonochromeWhite: true },
  { name: 'Gobierno de Tecate', sector: 'Gobierno', src: withBase('/assets/clients/gobierno-tecate.png'), isMonochromeWhite: true },
  { name: 'Monte Xanic', sector: 'Vitivinícola', src: withBase('/assets/clients/monte-xanic.png'), isMonochromeWhite: true },
  { name: 'Domecq', sector: 'Vitivinícola', src: withBase('/assets/clients/domecq.png'), isMonochromeWhite: true },
  { name: 'Epione Medical & Business Tower', sector: 'Salud', src: withBase('/assets/clients/epione.png'), isMonochromeWhite: true },
  { name: 'Sirona Medical Care Center', sector: 'Salud', src: withBase('/assets/clients/sirona.png'), isMonochromeWhite: true },
  { name: 'Chirey Ensenada', sector: 'Automotriz', src: withBase('/assets/clients/chirey-ensenada.png'), isMonochromeWhite: true },
  { name: 'Bodegas de Santo Tomás', sector: 'Vitivinícola', src: withBase('/assets/clients/bodegas-santo-tomas.png'), isMonochromeWhite: true },
  { name: 'Punta Morro Hotel', sector: 'Hospitalidad', src: withBase('/assets/clients/punta-morro.png'), isMonochromeWhite: true },
  { name: 'EM Manufacturing', sector: 'Manufactura', src: withBase('/assets/clients/em-manufacturing.png'), isMonochromeWhite: true },
  { name: 'Thor Urbana', sector: 'Desarrollo', src: withBase('/assets/clients/thor-urbana.png'), isMonochromeWhite: true },
  { name: 'Nissan Ensenada', sector: 'Automotriz', src: withBase('/assets/clients/nissan-ensenada.png'), isMonochromeWhite: true },
  // 14 clientes reales de PVIntegra (compartidos por Diego)
  { name: 'Comex', sector: 'Retail · PVIntegra', src: withBase('/assets/clients/comex.png'), isMonochromeWhite: true },
  { name: 'El Mejor Pan de Tecate', sector: 'Alimentos · PVIntegra', src: withBase('/assets/clients/el-mejor-pan-tecate.png'), isMonochromeWhite: true },
  { name: 'Café la Churrería', sector: 'Alimentos · PVIntegra', src: withBase('/assets/clients/cafe-la-churreria.png'), isMonochromeWhite: true },
  { name: 'Steel Materiales', sector: 'Construcción · PVIntegra', src: withBase('/assets/clients/steel-materiales.png'), isMonochromeWhite: true },
  { name: "D'Volada Café & Smoothies", sector: 'Alimentos · PVIntegra', src: withBase('/assets/clients/dvolada.png'), isMonochromeWhite: true },
  { name: 'AD Baños Portátiles', sector: 'Servicios · PVIntegra', src: withBase('/assets/clients/ad-banos-portatiles.png'), isMonochromeWhite: true },
  { name: 'Phone Center', sector: 'Retail · PVIntegra', src: withBase('/assets/clients/phone-center.png'), isMonochromeWhite: true },
  { name: 'Pacífico Padel Club', sector: 'Entretenimiento · PVIntegra', src: withBase('/assets/clients/pacifico-padel-club.png'), isMonochromeWhite: true },
  { name: 'Bimba', sector: 'Comercio · PVIntegra', src: withBase('/assets/clients/bimba.png'), isMonochromeWhite: true },
  { name: 'Camalu Produce', sector: 'Agroindustria · PVIntegra', src: withBase('/assets/clients/camalu-produce.png'), isMonochromeWhite: true },
  { name: 'El Trailero Taquería', sector: 'Alimentos · PVIntegra', src: withBase('/assets/clients/el-trailero-taqueria.png'), isMonochromeWhite: true },
  { name: 'Distribuidora JC', sector: 'Distribución · PVIntegra', src: withBase('/assets/clients/distribuidora-jc.png'), isMonochromeWhite: true },
  { name: 'Depósito Baja', sector: 'Bebidas · PVIntegra', src: withBase('/assets/clients/deposito-baja.png'), isMonochromeWhite: true },
  { name: "Mariela's Cake Shop", sector: 'Repostería · PVIntegra', src: withBase('/assets/clients/marielas-cake-shop.png'), isMonochromeWhite: true },
  // 18 clientes reales de transporte, logística e industria · TruckControl (lista de Rubén)
  { name: 'Tecma Group', sector: 'Logística y Transporte · TruckControl', src: withBase('/assets/clients/tecma.png'), isMonochromeWhite: true },
  { name: 'Transportes Santa Lucía', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/santa-lucia.png'), isMonochromeWhite: true },
  { name: 'Carolina Trucking Inc.', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/carolina-trucking.png'), isMonochromeWhite: true },
  { name: 'DLR Autotransportes', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/dlr.png'), isMonochromeWhite: true },
  { name: 'Duran Freight Corp', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/duran-freight.png'), isMonochromeWhite: true },
  { name: 'In Ramírez Logistics', sector: 'Logística · TruckControl', src: withBase('/assets/clients/in-ramirez.png'), isMonochromeWhite: true },
  { name: 'Ensenada Transport Logistic', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/etl.png'), isMonochromeWhite: true },
  { name: 'BC Logistics', sector: 'Logística · TruckControl', src: withBase('/assets/clients/bcl.png'), isMonochromeWhite: true },
  { name: 'ALPI Logistics', sector: 'Logística · TruckControl', src: withBase('/assets/clients/alpi.png'), isMonochromeWhite: true },
  { name: 'NexGen Transportation', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/nexgen.png'), isMonochromeWhite: true },
  { name: 'LU Cargo Transportes', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/lu-cargo.png'), isMonochromeWhite: true },
  { name: 'LTI Logistics Group', sector: 'Logística · TruckControl', src: withBase('/assets/clients/lti.png'), isMonochromeWhite: true },
  { name: 'Loras Trucking', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/loras-trucking.png'), isMonochromeWhite: true },
  { name: 'Grupo H Transportes', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/grupo-h.png'), isMonochromeWhite: true },
  { name: 'Transportes HARF', sector: 'Autotransporte · TruckControl', src: withBase('/assets/clients/harf.png'), isMonochromeWhite: true },
  { name: 'ABBA Logistic', sector: 'Logística y Almacenaje · TruckControl', src: withBase('/assets/clients/abba-logistic.png'), isMonochromeWhite: true },
  { name: 'Factory1', sector: 'Manufactura y Fulfillment · TruckControl', src: withBase('/assets/clients/factory1.png'), isMonochromeWhite: true },
  { name: 'Plextyren', sector: 'Industria y Distribución · TruckControl', src: withBase('/assets/clients/plextyren.png'), isMonochromeWhite: true },
];

export const STATS = [
  { value: '15+', label: 'Años operando', detail: 'Desde 2010 en B.C.' },
  { value: `${CLIENTS.length}+`, label: 'Empresas y comercios', detail: 'Industria, transporte, retail, gobierno y PyMEs' },
  { value: '24/7', label: 'Seguimiento continuo', detail: 'Consultoría y soporte permanente' },
  { value: '100%', label: 'Redes certificadas', detail: 'Pruebas Fluke y garantía' },
];

export const TRUCKCONTROL_CLIENTS: { name: string; sector: string; src: string; darkTile?: boolean }[] = [
  { name: 'Tecma Group', sector: 'Shelter y Transporte', src: withBase('/assets/clients-truck/tecma.png') },
  { name: 'Transportes Santa Lucía', sector: 'Carga Federal', src: withBase('/assets/clients-truck/santa-lucia.png') },
  { name: 'Carolina Trucking Inc.', sector: 'Drayage Fronterizo', src: withBase('/assets/clients-truck/carolina-trucking.png') },
  { name: 'DLR Autotransportes', sector: 'Autotransporte', src: withBase('/assets/clients-truck/dlr.png') },
  { name: 'Duran Freight Corp', sector: 'Carga Binacional', src: withBase('/assets/clients-truck/duran-freight.png') },
  { name: 'In Ramírez Logistics', sector: 'Logística', src: withBase('/assets/clients-truck/in-ramirez.png'), darkTile: true },
  { name: 'Ensenada Transport Logistic', sector: 'Transporte Refrigerado', src: withBase('/assets/clients-truck/etl.png') },
  { name: 'BC Logistics', sector: 'C-TPAT / OEA', src: withBase('/assets/clients-truck/bcl.png') },
  { name: 'ALPI Logistics', sector: 'Logística Binacional', src: withBase('/assets/clients-truck/alpi.png') },
  { name: 'NexGen Transportation', sector: 'Drayage y Patios', src: withBase('/assets/clients-truck/nexgen.png') },
  { name: 'LU Cargo Transportes', sector: 'Carga Terrestre', src: withBase('/assets/clients-truck/lu-cargo.png') },
  { name: 'LTI Logistics Group', sector: 'Comercio Exterior', src: withBase('/assets/clients-truck/lti.png') },
  { name: 'Loras Trucking', sector: 'Autotransporte', src: withBase('/assets/clients-truck/loras-trucking.png') },
  { name: 'Grupo H Transportes', sector: 'Contenedores', src: withBase('/assets/clients-truck/grupo-h.png') },
  { name: 'Transportes HARF', sector: 'Carga Especializada', src: withBase('/assets/clients-truck/harf.png') },
  { name: 'ABBA Logistic', sector: 'Almacenaje y Carga', src: withBase('/assets/clients-truck/abba-logistic.png') },
  { name: 'Factory1', sector: 'Fulfillment', src: withBase('/assets/clients-truck/factory1.png'), darkTile: true },
  { name: 'Plextyren', sector: 'Industria', src: withBase('/assets/clients-truck/plextyren.png') },
];

export const PV_INTEGRA_CLIENTS: { name: string; sector: string; src: string; darkTile?: boolean }[] = [
  { name: 'Comex', sector: 'Retail', src: withBase('/assets/clients-pv/comex.png') },
  { name: 'El Mejor Pan de Tecate', sector: 'Panadería', src: withBase('/assets/clients-pv/el-mejor-pan-tecate.png') },
  { name: 'Café la Churrería', sector: 'Alimentos', src: withBase('/assets/clients-pv/cafe-la-churreria.png') },
  { name: 'Steel Materiales', sector: 'Construcción', src: withBase('/assets/clients-pv/steel-materiales.png') },
  { name: "D'Volada Café & Smoothies", sector: 'Bebidas', src: withBase('/assets/clients-pv/dvolada.png'), darkTile: true },
  { name: 'AD Baños Portátiles', sector: 'Servicios', src: withBase('/assets/clients-pv/ad-banos-portatiles.png') },
  { name: 'Phone Center', sector: 'Tecnología', src: withBase('/assets/clients-pv/phone-center.png'), darkTile: true },
  { name: 'Pacífico Padel Club', sector: 'Deportes', src: withBase('/assets/clients-pv/pacifico-padel-club.png') },
  { name: 'Bimba', sector: 'Comercio', src: withBase('/assets/clients-pv/bimba.png') },
  { name: 'Camalu Produce', sector: 'Agroindustria', src: withBase('/assets/clients-pv/camalu-produce.png') },
  { name: 'El Trailero Taquería', sector: 'Restaurantes', src: withBase('/assets/clients-pv/el-trailero-taqueria.png') },
  { name: 'Distribuidora JC', sector: 'Distribución', src: withBase('/assets/clients-pv/distribuidora-jc.png') },
  { name: 'Depósito Baja', sector: 'Bebidas', src: withBase('/assets/clients-pv/deposito-baja.png') },
  { name: "Mariela's Cake Shop", sector: 'Repostería', src: withBase('/assets/clients-pv/marielas-cake-shop.png') },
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
    src: withBase('/assets/photos/infra-fibra-fusion.jpg'),
    title: 'Fusión de Fibra Óptica',
    tag: 'Fibra Óptica',
  },
  {
    src: withBase('/assets/photos/infra-fluke-loss.jpg'),
    title: 'Medición Óptica SimpliFiber Pro',
    tag: 'Certificación',
  },
  {
    src: withBase('/assets/photos/infra-cableado-azul.jpg'),
    title: 'Peinado y Etiquetado Panduit',
    tag: 'Cableado Estructurado',
  },
  {
    src: withBase('/assets/photos/infra-cctv-domo.jpg'),
    title: 'Videovigilancia Empresarial',
    tag: 'CCTV',
  },
  {
    src: withBase('/assets/photos/infra-nvr-switch.jpg'),
    title: 'Rack NVR y Switching PoE',
    tag: 'Seguridad',
  },
  {
    src: withBase('/assets/photos/infra-cuadrilla-campo.jpg'),
    title: 'Cuadrilla Certificada en Campo',
    tag: 'Operación',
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
    num: 1,
    slug: withBase('/landing-1'),
    name: 'Obsidian Monograph',
    subtitle: 'Oscuro Editorial Mate · Schibsted Grotesk',
    motionLabel: 'Blur progresivo por palabra',
    description:
      'Evolución madura de la L1 favorita: fondo #0D111A mate sin neón, acentos sólidos azul hielo #A0C9EE, foto real certificada y lectura serena.',
    swatches: ['#0D111A', '#131926', '#4E6981', '#A0C9EE'],
  },
  {
    num: 2,
    slug: withBase('/landing-2'),
    name: 'Editorial Warm Paper',
    subtitle: 'Claro Espacioso estilo Pixzelle · Plus Jakarta Sans',
    motionLabel: 'Blur progresivo + acento con resorte',
    description:
      'Alternancia #FFFFFF / #F8F9FA con esquinas rectas, sombra arquitectónica sutil, tarjeta Reto→Solución y wordmark gigante en footer.',
    swatches: ['#FFFFFF', '#F8F9FA', '#003463', '#4E6981'],
  },
  {
    num: 3,
    slug: withBase('/landing-3'),
    name: 'Navy Editorial Serif',
    subtitle: 'Consultoría Ejecutiva · Instrument Serif + DM Sans',
    motionLabel: 'Líneas enmascaradas desde abajo',
    description:
      'Sobriedad corporativa alternando azul noche #0B1320 y papel marfil #F7F8FA con titulares editoriales en serif e itálica.',
    swatches: ['#0B1320', '#F7F8FA', '#003463', '#94A3B8'],
  },
  {
    num: 4,
    slug: withBase('/landing-4'),
    name: 'Swiss Typographic Grid',
    subtitle: 'Retícula Arquitectónica 1px · Archivo + IBM Plex Sans',
    motionLabel: 'Barrido horizontal por línea',
    description:
      'Esquinas 0px, índices grandes, líneas hairline visibles y matriz expansible de servicios con revelados clip-path.',
    swatches: ['#FFFFFF', '#003463', '#0D111A', '#E2E8F0'],
  },
  {
    num: 5,
    slug: withBase('/landing-5'),
    name: 'Slate & Steel Studio',
    subtitle: 'Tonos Acero del PDF · Hanken Grotesk + Source Sans 3',
    motionLabel: 'Palabras enmascaradas en diagonal',
    description:
      'Atmósfera media-oscura en azul acero (#1B2638 / #24344D / #4E6981) con explorador limpio de divisiones y galería sobria.',
    swatches: ['#1B2638', '#24344D', '#4E6981', '#A0C9EE'],
  },
  {
    num: 6,
    slug: withBase('/landing-6'),
    name: 'Baja Industrial Magazine',
    subtitle: 'Narrativa Fotográfica · Newsreader + Public Sans',
    motionLabel: 'Líneas con giro editorial',
    description:
      'Hero fotográfico full-bleed de obra real en Ensenada y pliegos editoriales alternos blanco/marino enfocados en credibilidad de campo.',
    swatches: ['#0E1726', '#FFFFFF', '#213C71', '#A0C9EE'],
  },
  {
    num: 7,
    slug: withBase('/landing-7'),
    name: 'Minimalist Blueprint',
    subtitle: 'Plano Técnico Limpio · Red Hat Display + Text',
    motionLabel: 'Trazado carácter por carácter',
    description:
      'Papel técnico #F5F7FA con cuadrícula sutil, tinta #003463, especificaciones claras y banda azul corporativo para el marquee de clientes.',
    swatches: ['#F5F7FA', '#003463', '#1E293B', '#4E6981'],
  },
  {
    num: 8,
    slug: withBase('/landing-8'),
    name: 'Asymmetric Split Folio',
    subtitle: 'Columnas Sticky Editoriales · Epilogue + Inter',
    motionLabel: 'Tinta progresiva ligada al scroll',
    description:
      'Composición contemporánea de columna fija izquierda y contenido fluido derecha, alternando #0D111A y #FFFFFF.',
    swatches: ['#0D111A', '#FFFFFF', '#4E6981', '#003463'],
  },
  {
    num: 9,
    slug: withBase('/landing-9'),
    name: 'Monochrome Navy Luxury',
    subtitle: 'Holding Corporativo · Cormorant Garamond + Work Sans',
    motionLabel: 'Asentamiento de espaciado serif',
    description:
      'Máxima sobriedad ejecutiva para Grupo JFTI Soluciones: tipografía serif escultórica, mucho aire y contacto directo.',
    swatches: ['#0A0F1A', '#141B29', '#FFFFFF', '#B8D0E8'],
  },
  {
    num: 10,
    slug: withBase('/landing-10'),
    name: 'Contrast Blocks Studio',
    subtitle: 'Bloques Sólidos · Barlow Condensed + Barlow',
    motionLabel: 'Impacto vertical de póster',
    description:
      'Grandes planos de color sólidos (#FFFFFF, #003463, #0D111A, #E8F0F8) sin degradados, switcher directo de divisiones y cierre tipográfico.',
    swatches: ['#FFFFFF', '#E8F0F8', '#003463', '#0D111A'],
  },
  {
    num: 11,
    slug: withBase('/landing-11'),
    name: 'Corporativo 2026 · Tech & IA',
    subtitle: 'Fondos del PDF 2026 + IA al inicio · Plus Jakarta + IBM Plex',
    motionLabel: 'Palabras enmascaradas en diagonal',
    description:
      'Propuesta fiel a la presentación 2026: trama triangular oscura, arte azul wireframe del PDF, video promocional e IA/ERP desde el primer pantallazo.',
    swatches: ['#0D111A', '#1B2D45', '#4E6981', '#A0C9EE'],
  },
];
