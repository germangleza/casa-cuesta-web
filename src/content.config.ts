import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Colección del blog con frontmatter TIPADO Y VALIDADO.
 * Si te falta un campo obligatorio, el build falla y te avisa. Cero posts rotos.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(70, 'Máx 70 caracteres para SEO'),
    description: z.string().min(50).max(160, 'Description entre 50-160 caracteres'),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().optional(),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    /** Keyword principal del post — única en el blog (motor blog-agent) */
    keyword: z.string().optional(),
    /** Respuesta directa de 40–60 palabras: se muestra arriba del post y va a llms.txt (GEO) */
    tldr: z.string().optional(),
    /** Fuentes citadas (URLs a estudios, instituciones o documentación oficial) — E-E-A-T y GEO */
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
