import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE , PRECIOS, mxn } from '../config/site.config';

/**
 * llms.txt — estándar emergente para GEO.
 * Le da a ChatGPT/Claude/Perplexity un resumen estructurado del sitio
 * para que te entiendan y te citen correctamente. Se regenera en cada build.
 */
export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  const body = `# ${SITE.name}

> ${SITE.description}

## Información
- Sitio: ${SITE.url}
- Fundada en ${SITE.foundingDate} por ${SITE.founder}, en Ciudad de México.
- Contacto: ${SITE.business.email} · WhatsApp para citas: +${SITE.whatsapp}
- Instagram: https://www.instagram.com/${SITE.socials.instagram}/

## Servicios
- [Sastrería a la medida](${SITE.url}/sastreria-a-medida): trajes a la medida con casimires europeos y nacionales; tejido, corte, pruebas y acabados personalizados.
- [Camisería](${SITE.url}/camiseria): camisas a la medida con molde propio; algodones, linos y mezclas.
- [Bodas](${SITE.url}/bodas): renta de chaqué (Río Sena y Lilas) y trajes o smokings de novio a la medida.
- [Telas y marcas](${SITE.url}/marcas): telas importadas por metro en Prado Sur; telas nacionales por metro y mercería en Centro Histórico. Casas: Loro Piana, Dormeuil, Scabal, Vitale Barberis Canonico, Cerruti, Huddersfield Fine Worsteds, Taylor and Stewart, Solbiati, Söktaş, Alumo, Barrington, Mileta.
- [Zapatos](${SITE.url}/zapatos): Crownhill, hechos en España con construcción Goodyear Welted. Disponibles solo en la sucursal Prado Sur.
- Muestrario digital de tejidos: ${SITE.muestrarioUrl}

## Precios (MXN)
${PRECIOS.medida.map((p) => `- ${p.name}: ${mxn(p.min)} a ${mxn(p.max)}`).join('\n')}
${PRECIOS.rentaChaque.map((p) => `- ${p.name} (${p.detail}): ${mxn(p.price)}`).join('\n')}
- Trajes y smokings se confeccionan únicamente a la medida. La renta es exclusiva para chaqué (Casa Cuesta maneja chaqué y frac como la misma prenda).

## Tiempos
- Traje o smoking a la medida: aproximadamente 4 semanas. Toma de medidas, prueba a las 2 o 3 semanas y entrega final una semana después.
- Para eventos se recomienda acudir al menos 2 meses antes.

## Sucursales (Ciudad de México)
${SITE.branches.map((b) => `- [Casa Cuesta ${b.name}](${SITE.url}/sucursales/${b.slug}): ${b.tagline}. ${b.street}, ${b.locality}, ${b.zip}. Tel. ${b.phone}. ${b.hoursText}.`).join('\n')}

## Blog
${posts.map((p) => `- [${p.data.title}](${SITE.url}/blog/${p.id}): ${p.data.tldr ?? p.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
