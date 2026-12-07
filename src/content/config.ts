import { defineCollection, z } from 'astro:content';

const verificationSchema = z.object({
  status: z.enum(['supported', 'partial']),
  reviewed_by: z.string(), // puede estar vacío según contrato
  reviewed_at: z.string(), // puede estar vacío según contrato
});

// NOTA: `slug` es obligatorio en el frontmatter por contrato y debe coincidir
// con el nombre del archivo. Astro reserva `slug`, así que no se declara en el
// schema Zod; se valida (presencia, formato y coincidencia) en astro.config.mjs.
const articulos = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    lang: z.enum(['es']),
    status: z.enum(['published', 'draft']),
    ai_assisted: z.boolean(),
    category: z.string().min(1),
    tags: z.array(z.string().min(1)).min(1),
    source_ids: z.array(z.string().min(1)).min(1),
    source_urls: z.array(z.string().url()).min(1),
    verification: verificationSchema,
    summary: z.string().min(1),
  }),
});

export const collections = { articulos };
