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
      intro:
        'Nuestra casa en el corazón del Centro Histórico, sobre Av. 5 de Mayo, a unas cuadras del Zócalo. Aquí encuentras la selección de telas más amplia de Casa Cuesta y asesoría para sastrería y camisería a la medida.',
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
      intro:
        'En la colonia Cuauhtémoc, a pasos de Paseo de la Reforma. Una sucursal cómoda para quienes trabajan en la zona de Reforma y buscan sastrería a la medida cerca de la oficina.',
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
      intro:
        'Dentro de Plaza Lilas, en Lomas de Bezares. La opción más cercana para quienes viven o trabajan al poniente de la ciudad.',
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
      zapatos: true,
      intro:
        'En Lomas de Chapultepec, en la zona de Virreyes. Un espacio tranquilo para elegir tu tejido y hacer tus pruebas de sastrería con calma. Es la única sucursal donde encuentras los zapatos Crownhill.',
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
