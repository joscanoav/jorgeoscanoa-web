# CLAUDE.md — jorgeoscanoa-web

## Qué es
Web matriz de **Jorge Oscanoa | AI & Education Lab** (lema: `Research · Build · Teach`). Sitio estático independiente del agente editorial (repo aparte). Dominio previsto: `jorgeoscanoa.com`.

## Temporal: noindex (revertir antes de publicar)
- `src/layouts/BaseLayout.astro` incluye `<meta name="robots" content="noindex, nofollow">` y `public/robots.txt` bloquea todo (`User-agent: *` + `Disallow: /`, sin `Sitemap`). **Revertir ambos** (quitar el meta y permitir el rastreo + añadir `Sitemap`) antes de publicar con el dominio real.

## Stack y comandos
- Astro 4 (estático, `output: 'static'`), sin dependencias innecesarias. Node/npm.
- `npm install` · `npm run dev` · `npm run build` · `npm run preview`
- Deploy: Netlify (`netlify.toml`, publish `dist/`, build `npm run build`).

## Estructura clave
- `src/content/articulos/` — colección `articulos` (Markdown = fuente de verdad).
- `src/content/config.ts` — esquema Zod **estricto** (falla el build si no cumple).
- `src/consts.ts` — marca, nav, enlaces y datos legales/configurables (valores `[PENDIENTE]` visibles a propósito).
- `src/pages/` — rutas: `/`, `/sobre-mi/`, `/ai-education/` (+ `[...slug]`), `/peru/`, `/espana/oposiciones/`, `/proyectos/`, `/contacto/`, `/privacidad/`, `gracias`, `404`, `sitemap.xml`.
- `public/images/` — assets optimizados (foto en webp). `public/` también: `robots.txt`, `favicon.svg`, `og-default.svg`.

## Contrato de artículos (decisiones)
- Fuente canónica: `docs/CONTRATO_MARKDOWN.md` (sección 3). `docs/PROYECTO.md` define la visión.
- Frontmatter obligatorio: `title, slug, date, lang, status, ai_assisted, category, tags, source_ids, source_urls, verification{status,reviewed_by,reviewed_at}, summary`. `lang: es`, `status: published|draft`.
- La noticia ancla es el **primer** elemento de `source_ids` y de `source_urls`.
- `slug` debe coincidir exactamente con el nombre de archivo (`yyyy-mm-dd-tema.md`); se valida en `astro.config.mjs` (hook de build). (`slug` no se declara en Zod porque Astro lo reserva.)
- La web solo lista/muestra `status: published`. El artículo de ejemplo está en `draft` y solo se ve en `dev`.
- En la UI se muestra “Asistido por IA” y “Contrastado con el texto de la fuente: sí/parcial” (nunca “verificado”). La sección `## Mi criterio` la redacta Jorge.

## Diseño
- Tokens CSS propios en `src/styles/global.css`, tomados de la plataforma `ascenso-docente` (`docs/referencia-diseno/theme.css`): paleta navy/dorado (`--navy`, `--gold`), Georgia para títulos, Inter/system sans para cuerpo, radios, sombras. Sin librerías de UI.
- Dirección editorial/personal (no portal genérico). Foto de portada en color (sin filtros), borde fino dorado, radio 14px, sombra suave, recorte cabeza/hombros.
- Accesible (WCAG AA), responsive, sin vídeo ni animaciones pesadas.

## Contenido y reglas
- Idioma: español. Preparado para inglés después (campo `lang`, textos UI centralizados, rutas sin prefijo compatibles con futuro `/en/`); no duplicar contenido ahora.
- No inventar datos/cifras/testimonios/credenciales. Lo desconocido queda como marcador `[PENDIENTE]` visible.
- Instituciones: se pueden nombrar como hechos de trayectoria o formación, pero sin logos y sin sugerir respaldo institucional.
- Sin claves/secretos en el repo. Sin integración de agente/podcast/newsletter/pagos en esta versión.

## Tareas internas pendientes
- Antes de comercializar de nuevo el banco completo de la plataforma de Perú, cerrar la verificación pendiente de preguntas contra fuentes primarias (nota retirada de `/peru/`).

## Formularios / privacidad
- Formularios Netlify Forms (estáticos): `data-netlify="true"`, `name`, input oculto `form-name`, honeypot, acción `/gracias/`. Cada formulario incluye consentimiento + enlace a `/privacidad/`.
- `/privacidad/` es borrador con `[PENDIENTE]` hasta revisión legal.
