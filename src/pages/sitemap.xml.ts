import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../consts';

const staticPages = [
  '/',
  '/ai-education/',
  '/peru/',
  '/espana/oposiciones/',
  '/proyectos/',
  '/sobre-mi/',
  '/contacto/',
  '/privacidad/',
];

export const GET: APIRoute = async () => {
  const articles = await getCollection('articulos', ({ data }) => data.status === 'published');
  const urls = [
    ...staticPages.map((path) => `${SITE.url}${path}`),
    ...articles.map((a) => `${SITE.url}/ai-education/${a.data.slug}/`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
