/**
 * ⚙️ CONFIGURACIÓN CENTRAL DEL SITIO
 * Este es EL ÚNICO archivo que necesitas editar al iniciar un proyecto nuevo.
 * Todo el sitio (SEO, schema, sitemap, RSS, llms.txt) se alimenta de aquí.
 */

export const SITE = {
  // === Básicos ===
  name: 'Casa Cuesta',
  url: 'https://casacuesta.com.mx',
  title: 'Casa Cuesta | Sastrería a la medida y telas finas en CDMX desde 1923',
  description:
    'Sastrería a la medida, camisería, trajes de boda y casimires europeos en Ciudad de México desde 1923. Cuatro sucursales en CDMX. Agenda tu cita.',
  locale: 'es_MX',
  lang: 'es',

  // === Marca ===
  logo: '/logo.png',
  logoLight: '/images/logo-blanco.png',
  ogImage: '/og-default.png',
  themeColor: '#111111',
  foundingDate: '1923',
  founder: 'Antonio Cuesta Guerra',

  // === Contacto / Negocio (para schema) ===
  business: {
    type: 'ClothingStore' as const,
    legalName: 'Casa Cuesta',
    email: 'contactocuesta@casacuesta.com.mx',
    phone: '+52 55 5512 0766',
    address: {
      street: 'Av. 5 de Mayo 29, Centro Histórico',
      city: 'Ciudad de México',
      state: 'CDMX',
      zip: '06000',
      country: 'MX',
    },
    geo: { lat: 19.434188, lng: -99.137687 },
    openingHours: ['Mo-Fr 10:00-19:00', 'Sa 10:00-15:00'] as string[],
  },

  /** WhatsApp de citas (línea atendida por Life Agent), solo dígitos con lada */
  whatsapp: '12569564201',

  /** Muestrario digital de tejidos */
  muestrarioUrl: 'https://muestrario-cuesta.lovable.app',

  // === Sucursales (schema ClothingStore por sucursal + landings /sucursales/[slug]) ===
  branches: [
    {
      slug: 'centro-historico',
      name: 'Centro Histórico',
      street: 'Av. 5 de Mayo 29, Centro Histórico',
      locality: 'Cuauhtémoc',
      zip: '06000',
      phone: '+52 55 5512 0766',
      hoursText: 'Lunes a viernes 10:00–19:00 · Sábado 10:00–15:00',
      openingHours: ['Mo-Fr 10:00-19:00', 'Sa 10:00-15:00'],
      geo: { lat: 19.434188, lng: -99.137687 },
      schemaType: 'Store',
      tagline: 'Telas nacionales por metro y mercería de sastrería',
      services: ['Telas nacionales por metro', 'Mercería de sastrería: botones, hilos, entretelas y más'],
      intro:
        'Nuestra casa en el corazón del Centro Histórico, sobre Av. 5 de Mayo, a unas cuadras del Zócalo. Aquí encuentras telas nacionales por metro y todos los artículos de mercería para sastrería: botones, hilos, entretelas y más.',
    },
    {
      slug: 'rio-sena',
      name: 'Río Sena',
      street: 'C. Río Sena 87',
      locality: 'Cuauhtémoc',
      zip: '06500',
      phone: '+52 55 5208 1455',
      hoursText: 'Lunes a viernes 10:00–18:30 · Sábado 10:00–13:30',
      openingHours: ['Mo-Fr 10:00-18:30', 'Sa 10:00-13:30'],
      geo: { lat: 19.429437, lng: -99.165813 },
      schemaType: 'ClothingStore',
      tagline: 'Trajes y camisas a la medida, renta de chaqué',
      services: ['Trajes a la medida', 'Camisas a la medida', 'Renta de chaqué'],
      intro:
        'En la colonia Cuauhtémoc, a pasos de Paseo de la Reforma. Aquí hacemos trajes y camisas a la medida y rentamos chaqué para bodas y ceremonias.',
    },
    {
      slug: 'lilas',
      name: 'Lilas',
      street: 'C. P.º de Las Lilas 92, Lomas de Bezares (Plaza Lilas)',
      locality: 'Miguel Hidalgo',
      zip: '11910',
      phone: '+52 55 9688 7767',
      hoursText: 'Lunes a viernes 10:00–19:00 · Sábado 10:00–14:00',
      openingHours: ['Mo-Fr 10:00-19:00', 'Sa 10:00-14:00'],
      geo: { lat: 19.387563, lng: -99.247563 },
      schemaType: 'ClothingStore',
      tagline: 'Trajes y camisas a la medida, renta de chaqué',
      services: ['Trajes a la medida', 'Camisas a la medida', 'Renta de chaqué'],
      intro:
        'Dentro de Plaza Lilas, en Lomas de Bezares, al poniente de la ciudad. Aquí hacemos trajes y camisas a la medida y rentamos chaqué para bodas y ceremonias.',
    },
    {
      slug: 'prado-sur',
      name: 'Prado Sur',
      street: 'Prado Sur 120, Lomas - Virreyes, Lomas de Chapultepec IV Secc.',
      locality: 'Miguel Hidalgo',
      zip: '11000',
      phone: '+52 55 5512 8040',
      hoursText: 'Lunes a viernes 10:00–19:00 · Sábado 10:00–15:00',
      openingHours: ['Mo-Fr 10:00-19:00', 'Sa 10:00-15:00'],
      geo: { lat: 19.426313, lng: -99.204937 },
      schemaType: 'ClothingStore',
      tagline: 'Trajes y camisas a la medida, telas importadas y zapatos Crownhill',
      services: ['Trajes a la medida', 'Camisas a la medida', 'Telas importadas por metro', 'Zapatos Crownhill'],
      intro:
        'En Lomas de Chapultepec, en la zona de Virreyes. Aquí hacemos trajes y camisas a la medida, vendemos telas importadas por metro de las grandes casas europeas y es la única sucursal con zapatos Crownhill.',
    },
  ],

  // === Redes sociales (para schema sameAs y footer) ===
  socials: {
    twitter: '',
    instagram: 'casa.cuesta',
    facebook: '',
    linkedin: '',
    youtube: '',
    tiktok: '',
  },

  // === Blog ===
  blog: {
    title: 'Guías de estilo',
    description: 'Guías de sastrería, telas y etiqueta de Casa Cuesta.',
    postsPerPage: 10,
    defaultAuthor: 'Casa Cuesta',
  },

  // === Analytics (opcional, deja vacío si no usas) ===
  analytics: {
    plausibleDomain: '',
    googleAnalyticsId: '',
  },
} as const;

export type SiteConfig = typeof SITE;
export type Branch = (typeof SITE.branches)[number];

/** Servicios del formulario de cita y en qué sucursales se ofrecen */
export const CITA_SERVICES: { label: string; branches: string[] }[] = [
  { label: 'Traje a la medida', branches: ['rio-sena', 'lilas', 'prado-sur'] },
  { label: 'Smoking / tuxedo a la medida', branches: ['rio-sena', 'lilas', 'prado-sur'] },
  { label: 'Camisa a la medida', branches: ['rio-sena', 'lilas', 'prado-sur'] },
  { label: 'Renta de chaqué', branches: ['rio-sena', 'lilas'] },
  { label: 'Telas importadas por metro', branches: ['prado-sur'] },
  { label: 'Zapatos Crownhill', branches: ['prado-sur'] },
  { label: 'Telas nacionales por metro', branches: ['centro-historico'] },
  { label: 'Mercería de sastrería', branches: ['centro-historico'] },
  { label: 'Otro', branches: ['centro-historico', 'rio-sena', 'lilas', 'prado-sur'] },
];

/** Precios confirmados por el cliente (MXN, dic 2026). Única fuente para páginas, FAQs, schema y llms.txt */
export const PRECIOS = {
  medida: [
    { name: 'Traje a la medida de 2 piezas', min: 16000, max: 26500 },
    { name: 'Smoking, tuxedo o traje de 3 piezas a la medida', min: 19500, max: 28500 },
  ],
  rentaChaque: [
    { name: 'Renta básica de chaqué', detail: 'Saco, pantalón y chaleco en azul marino', price: 6000 },
    { name: 'Renta de chaqué a la medida', detail: 'Saco en marino oscuro', price: 10000 },
    { name: 'Renta solo saco', detail: 'Saco de chaqué', price: 3500 },
  ],
};
export const mxn = (n: number) => `$${n.toLocaleString('es-MX')} MXN`;

/** Nombres de las sucursales que ofrecen un servicio, en texto ("Río Sena, Lilas y Prado Sur") */
export function branchesFor(label: string): string {
  const slugs = CITA_SERVICES.find((s) => s.label === label)?.branches ?? [];
  const names = SITE.branches.filter((b) => slugs.includes(b.slug)).map((b) => b.name);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} y ${names.at(-1)}` : names[0] ?? '';
}

/** Link de WhatsApp con mensaje opcional */
export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** URLs sociales completas derivadas del config */
export function socialUrls(): string[] {
  const s = SITE.socials;
  return [
    s.twitter && `https://twitter.com/${s.twitter}`,
    s.instagram && `https://instagram.com/${s.instagram}`,
    s.facebook && `https://facebook.com/${s.facebook}`,
    s.linkedin && `https://linkedin.com/company/${s.linkedin}`,
    s.youtube && `https://youtube.com/@${s.youtube}`,
    s.tiktok && `https://tiktok.com/@${s.tiktok}`,
  ].filter(Boolean) as string[];
}
