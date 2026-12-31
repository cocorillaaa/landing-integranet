export type TcCategoryKey = 'operacion' | 'taller' | 'fiscal' | 'finanzas';

export type TcFlowDirection = 'in' | 'out' | 'bidi';

export type TcIconName =
  | 'wrench'
  | 'package'
  | 'calculator'
  | 'container'
  | 'warehouse'
  | 'file-check'
  | 'route-doc'
  | 'receipt'
  | 'shield-check'
  | 'globe'
  | 'shopping-cart'
  | 'landmark'
  | 'wallet'
  | 'banknote'
  | 'users'
  | 'id-card'
  | 'truck'
  | 'map-pin';

export interface TcCategory {
  key: TcCategoryKey;
  label: string;
  shortLabel: string;
  color: string;
  summary: string;
}

export interface TcModule {
  id: string;
  index: number;
  title: string;
  labelLines: string[];
  category: TcCategoryKey;
  flow: TcFlowDirection;
  icon: TcIconName;
  summary: string;
  capabilities: string[];
  connected: string[];
  integrations?: string[];
}

export const TC_FLOW_LABELS: Record<TcFlowDirection, string> = {
  in: 'Alimenta al ERP',
  out: 'Salida y control',
  bidi: 'Sincronización bidireccional',
};

export const TC_CATEGORIES: TcCategory[] = [
  {
    key: 'operacion',
    label: 'Operación y GPS',
    shortLabel: 'Operación',
    color: '#9BC0E2',
    summary: 'Flota, operadores, rutas GPS, yarda y renta de equipo en tiempo real.',
  },
  {
    key: 'taller',
    label: 'Taller y costeo',
    shortLabel: 'Taller',
    color: '#6CA6D4',
    summary: 'Mantenimiento, almacén de refacciones, compras y rentabilidad por unidad.',
  },
  {
    key: 'fiscal',
    label: 'Fiscal y fronterizo',
    shortLabel: 'Fiscal',
    color: '#4A83B0',
    summary: 'Cumplimiento MX/USA: Carta Porte, e-Manifest, CFDI y trazabilidad C-TPAT.',
  },
  {
    key: 'finanzas',
    label: 'Finanzas, RH y portal',
    shortLabel: 'Finanzas',
    color: '#80B0D8',
    summary: 'Cobranza, bancos, nómina, recursos humanos, BI y autoatención para clientes.',
  },
];

export const TC_CATEGORY_MAP = Object.fromEntries(
  TC_CATEGORIES.map((cat) => [cat.key, cat]),
) as Record<TcCategoryKey, TcCategory>;

export const TC_CORE_HUB = {
  label: 'TruckControl ERP',
  subtitle: 'BI · Big Data · Reportes ejecutivos',
  apps: ['App Chofer', 'App Guardia', 'App Tráfico', 'App Gerencia'],
  bridges: ['CONTPAQi Comercial', 'QuickBooks'],
};

/**
 * 18 módulos oficiales del Diagrama General de TruckControl ERP,
 * ordenados en sentido horario empezando en -80° (corona superior derecha).
 */
export const TC_MODULES: TcModule[] = [
  {
    id: 'taller',
    index: 1,
    title: 'Taller y Mantenimiento',
    labelLines: ['Taller y', 'Mantenimiento'],
    category: 'taller',
    flow: 'bidi',
    icon: 'wrench',
    summary: 'Órdenes de trabajo preventivas y correctivas con historial mecánico completo por tractor y caja.',
    capabilities: [
      'Programación preventiva por kilometraje o fecha',
      'Bitácora de fallas, diagnósticos y tiempos muertos',
      'Descuento automático de refacciones al almacén',
    ],
    connected: ['refacciones', 'costeo', 'unidades', 'compras'],
    integrations: ['App Guardia', 'App Chofer'],
  },
  {
    id: 'refacciones',
    index: 2,
    title: 'Inventario de Refacciones',
    labelLines: ['Inventario de', 'Refacciones'],
    category: 'taller',
    flow: 'in',
    icon: 'package',
    summary: 'Control de existencias, máximos y mínimos, números de parte y salidas asignadas a cada orden de taller.',
    capabilities: [
      'Kardex por almacén, anaquel y unidad destino',
      'Alertas automáticas de punto de reorden',
      'Conciliación con entradas de compras y garantías',
    ],
    connected: ['taller', 'compras', 'costeo'],
  },
  {
    id: 'costeo',
    index: 3,
    title: 'Costeo de Unidades',
    labelLines: ['Costeo de', 'Unidades'],
    category: 'taller',
    flow: 'out',
    icon: 'calculator',
    summary: 'Rentabilidad real por viaje, tractocamión y cliente consolidando diésel, casetas, taller y liquidaciones.',
    capabilities: [
      'Costo por kilómetro y margen neto por operación',
      'Comparativo de rendimiento entre unidades y rutas',
      'Indicadores ejecutivos listos para BI y Big Data',
    ],
    connected: ['unidades', 'taller', 'refacciones', 'facturacion'],
    integrations: ['BI y Big Data'],
  },
  {
    id: 'cajas',
    index: 4,
    title: 'Renta de Cajas',
    labelLines: ['Renta de Cajas'],
    category: 'operacion',
    flow: 'bidi',
    icon: 'container',
    summary: 'Administración de contratos de arrendamiento de cajas secas y refrigeradas, tarifas y vigencias.',
    capabilities: [
      'Control de entregas, recepciones y daños en intercambio',
      'Cálculo automático de días de renta y cargos extra',
      'Corte periódico vinculado a facturación y cobranza',
    ],
    connected: ['yarda', 'cxc', 'facturacion', 'unidades'],
  },
  {
    id: 'yarda',
    index: 5,
    title: 'Renta de espacios en yarda y unidades',
    labelLines: ['Renta de yarda', 'y unidades'],
    category: 'operacion',
    flow: 'bidi',
    icon: 'warehouse',
    summary: 'Mapa de disponibilidad de cajones en patio, control de accesos y estancias de equipos propios o de terceros.',
    capabilities: [
      'Registro de entrada y salida desde App Guardia',
      'Control de ocupación por zona, fecha y cliente',
      'Evidencia fotográfica e inventarios de patio en vivo',
    ],
    connected: ['cajas', 'unidades', 'portal-clientes', 'gps'],
    integrations: ['App Guardia'],
  },
  {
    id: 'e-manifest',
    index: 6,
    title: 'e-Manifest',
    labelLines: ['e-Manifest'],
    category: 'fiscal',
    flow: 'out',
    icon: 'file-check',
    summary: 'Generación y envío electrónico de manifiestos de cruce fronterizo alineados con operaciones MX–USA.',
    capabilities: [
      'Reutilización directa de datos de viaje, chofer y unidad',
      'Validación de sellos, remolques y pedimentos previos al cruce',
      'Seguimiento de estatus para agilizar tiempos en garita',
    ],
    connected: ['carta-porte', 'ctpat', 'choferes', 'unidades'],
    integrations: ['Cruce MX · USA'],
  },
  {
    id: 'carta-porte',
    index: 7,
    title: 'Carta Porte',
    labelLines: ['Carta Porte'],
    category: 'fiscal',
    flow: 'out',
    icon: 'route-doc',
    summary: 'Emisión automatizada del complemento Carta Porte desde el tráfico operativo sin captura duplicada.',
    capabilities: [
      'Catálogos precargados de rutas, mercancías y operadores',
      'Validaciones fiscales SAT antes del timbrado',
      'Entrega digital inmediata al chofer y al cliente',
    ],
    connected: ['e-manifest', 'facturacion', 'gps', 'cxc'],
    integrations: ['SAT · CFDI', 'CONTPAQi Comercial'],
  },
  {
    id: 'facturacion',
    index: 8,
    title: 'Facturación Electrónica',
    labelLines: ['Facturación', 'Electrónica'],
    category: 'fiscal',
    flow: 'out',
    icon: 'receipt',
    summary: 'Timbrado de fletes, maniobras, estadías y rentas enlazado directamente con contabilidad externa.',
    capabilities: [
      'Facturación por viaje, lote o corte semanal de cliente',
      'Complementos de pago, notas de crédito y cancelaciones',
      'Enlace directo con CONTPAQi Comercial y QuickBooks',
    ],
    connected: ['carta-porte', 'cxc', 'bancos', 'costeo'],
    integrations: ['CONTPAQi Comercial', 'QuickBooks'],
  },
  {
    id: 'ctpat',
    index: 9,
    title: 'Certificación C-TPAT',
    labelLines: ['Certificación', 'C-TPAT'],
    category: 'fiscal',
    flow: 'bidi',
    icon: 'shield-check',
    summary: 'Trazabilidad documental, inspecciones de seguridad y auditoría digital para cruces certificados.',
    capabilities: [
      'Listas de inspección de 7 y 17 puntos con fotografía',
      'Historial auditable de sellos, accesos y responsables',
      'Resguardo centralizado de expedientes de cumplimiento',
    ],
    connected: ['e-manifest', 'unidades', 'choferes', 'portal-clientes'],
    integrations: ['App Guardia'],
  },
  {
    id: 'portal-clientes',
    index: 10,
    title: 'Plataforma web Clientes',
    labelLines: ['Plataforma web', 'Clientes'],
    category: 'finanzas',
    flow: 'out',
    icon: 'globe',
    summary: 'Portal de autoservicio para que tus clientes consulten sus embarques, evidencias y comprobantes 24/7.',
    capabilities: [
      'Estatus del viaje y seguimiento GPS en tiempo real',
      'Descarga de POD, Carta Porte y facturas vigentes',
      'Reducción de llamadas y consultas manuales a tráfico',
    ],
    connected: ['gps', 'cxc', 'carta-porte', 'facturacion'],
    integrations: ['Acceso Web 24/7'],
  },
  {
    id: 'compras',
    index: 11,
    title: 'Compras',
    labelLines: ['Compras'],
    category: 'taller',
    flow: 'in',
    icon: 'shopping-cart',
    summary: 'Ciclo completo desde la requisición de refacciones o servicios hasta la autorización y pago a proveedores.',
    capabilities: [
      'Requisiciones ligadas a órdenes de taller o gasto operativo',
      'Comparativo de cotizaciones y flujos de autorización',
      'Recepción automática hacia almacén y cuentas por pagar',
    ],
    connected: ['refacciones', 'taller', 'bancos'],
  },
  {
    id: 'bancos',
    index: 12,
    title: 'Bancos',
    labelLines: ['Bancos'],
    category: 'finanzas',
    flow: 'bidi',
    icon: 'landmark',
    summary: 'Control de cuentas, ingresos, egresos, anticipos y conciliación bancaria en moneda nacional y dólares.',
    capabilities: [
      'Saldos consolidados por cuenta y divisa (MXN / USD)',
      'Registro de transferencias, depósitos y pagos a proveedores',
      'Trazabilidad de flujo de efectivo contra facturación y nómina',
    ],
    connected: ['cxc', 'compras', 'nominas', 'facturacion'],
    integrations: ['QuickBooks'],
  },
  {
    id: 'cxc',
    index: 13,
    title: 'Clientes y cuentas por cobrar',
    labelLines: ['Clientes y', 'cuentas por cobrar'],
    category: 'finanzas',
    flow: 'bidi',
    icon: 'wallet',
    summary: 'Antigüedad de saldos, límites de crédito, estados de cuenta y seguimiento de cobranza por ejecutivo.',
    capabilities: [
      'Tablero de cartera vigente, por vencer y vencida',
      'Aplicación ágil de pagos parciales y complementos',
      'Control de tarifas y condiciones comerciales por cliente',
    ],
    connected: ['facturacion', 'bancos', 'portal-clientes', 'cajas'],
    integrations: ['CONTPAQi Comercial'],
  },
  {
    id: 'nominas',
    index: 14,
    title: 'Nóminas',
    labelLines: ['Nóminas'],
    category: 'finanzas',
    flow: 'out',
    icon: 'banknote',
    summary: 'Liquidación de operadores y cálculo de nómina administrativa integrado con viajes y anticipos.',
    capabilities: [
      'Esquemas por viaje, kilómetro, comisión o sueldo base',
      'Deducción automática de vales, préstamos y anticipos',
      'Histórico de recibos y reportes para dispersión bancaria',
    ],
    connected: ['rh', 'choferes', 'bancos'],
  },
  {
    id: 'rh',
    index: 15,
    title: 'Recursos Humanos',
    labelLines: ['Recursos Humanos'],
    category: 'finanzas',
    flow: 'in',
    icon: 'users',
    summary: 'Expediente digital de personal operativo y administrativo, vigencias médicas, asistencias y capacitaciones.',
    capabilities: [
      'Control de contratos, altas, bajas e incidencias',
      'Alertas de vencimiento de licencias y exámenes médicos',
      'Documentación auditable para certificaciones de transporte',
    ],
    connected: ['choferes', 'nominas', 'ctpat'],
  },
  {
    id: 'choferes',
    index: 16,
    title: 'Choferes',
    labelLines: ['Choferes'],
    category: 'operacion',
    flow: 'bidi',
    icon: 'id-card',
    summary: 'Asignación operativa de operadores, licencias federales, visas y comunicación directa desde la App Chofer.',
    capabilities: [
      'Validación de disponibilidad y vigencias antes de despachar',
      'Captura de evidencias, gastos y estatus desde el móvil',
      'Resumen de viajes, incidencias y desempeño por operador',
    ],
    connected: ['rh', 'unidades', 'gps', 'e-manifest'],
    integrations: ['App Chofer'],
  },
  {
    id: 'unidades',
    index: 17,
    title: 'Unidades',
    labelLines: ['Unidades'],
    category: 'operacion',
    flow: 'bidi',
    icon: 'truck',
    summary: 'Catálogo maestro de tractocamiones, cajas, plataformas y dollys con estatus operativo y documentación.',
    capabilities: [
      'Control de placas, seguros, permisos y verificaciones',
      'Estatus en vivo: disponible, en ruta, en yarda o en taller',
      'Asociación directa con GPS, taller y costeo acumulado',
    ],
    connected: ['choferes', 'gps', 'taller', 'costeo'],
    integrations: ['App Tráfico', 'App Gerencia'],
  },
  {
    id: 'gps',
    index: 18,
    title: 'Rutas y Tráfico GPS',
    labelLines: ['Rutas y', 'Tráfico GPS'],
    category: 'operacion',
    flow: 'bidi',
    icon: 'map-pin',
    summary: 'Despacho, geocercas y monitoreo satelital en tiempo real para coordinar salidas, cruces y entregas puntuales.',
    capabilities: [
      'Tablero de viajes activos con alertas de desvío o retraso',
      'Historial de recorridos y tiempos en planta o aduana',
      'Visibilidad compartida con Tráfico, Gerencia y clientes',
    ],
    connected: ['unidades', 'choferes', 'carta-porte', 'portal-clientes'],
    integrations: ['App Tráfico', 'GPS Satelital'],
  },
];
