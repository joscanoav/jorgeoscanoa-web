# Informe de auditoría del front — Jorge Oscanoa | AI & Education Lab

Fecha: 2026-12-07
Repositorio: `joscanoav/jorgeoscanoa-web` (Astro + TypeScript + Netlify)
Alcance: revisión visual de la portada en escritorio (1920 px, zoom 100 %) y móvil (iPhone 16 Pro Max, 440 px). **No se ha revisado el código de `src/`.**

## 0. Instrucciones para el agente

- Antes de cambiar nada, inspecciona `src/` y localiza los archivos reales (layout, hero, estilos globales, navegación). No asumas nombres.
- Conserva lo que funciona: paleta (azul marino, blanco roto, dorado), tipografía (serif en titulares + sans en texto) y diseño móvil. No rediseñes.
- No añadas dependencias nuevas salvo que sea imprescindible. Sin complejidad innecesaria.
- No cambies las rutas existentes (slugs) al renombrar elementos del menú: solo las etiquetas visibles.
- Respeta el contrato de contenido (sección 4). No crees artículos ni toques `src/content/articulos/` más allá del esquema.
- Si algún dato (cifras, textos) está marcado como "CONFIRMAR", déjalo como constante fácil de editar y avisa; no lo des por bueno.

## 1. Veredicto

Nota global: **8/10**. El front es actual, sobrio y profesional, no está anticuado. Tiene buena jerarquía tipográfica, buen espaciado y un móvil bien resuelto. Los puntos débiles son de contenido y credibilidad, más que de diseño.

## 2. Tareas priorizadas

### P1 — Impacto alto

**T1. Foto del hero**
- Problema: la imagen actual es un selfie con fondo cargado (techo, cristales, pantalla). Resta autoridad.
- Acción: sustituir por una nueva imagen que aportará Jorge (retrato con fondo limpio). Mientras tanto, dejar preparado el componente.
- Requisitos técnicos: usar el componente de imagen de Astro (`astro:assets`), formato WebP/AVIF, ancho de origen ≥ 1200 px, `width`/`height` definidos para evitar saltos de maquetación, `loading="eager"` (es el elemento principal de la portada), `alt` descriptivo ("Retrato de Jorge Oscanoa"), `object-fit: cover` con `object-position` ajustado a la cara.
- Criterio de aceptación: sin desplazamiento de layout, peso < 150 KB, buena visualización en escritorio y móvil.

**T2. Franja de pruebas bajo los botones del hero**
- Problema: no hay ninguna evidencia de credibilidad en la primera pantalla.
- Acción: añadir una franja discreta con 3 cifras, definidas en un único array/constante editable:
  1. "~50 docentes" matriculados en la plataforma de formación (CONFIRMAR cifra actual).
  2. "300 preguntas" de 2021 a 2025 documentadas (CONFIRMAR).
  3. "~12 noticias" seleccionadas cada semana con fuentes rastreables (CONFIRMAR).
- Restricción: **no** afirmar que el banco de preguntas está "verificado" ni "oficial": hay una verificación pendiente contra fuentes primarias.
- Estilo: mismo tono que el resto de la página, sin iconos llamativos; cifra en serif, etiqueta en sans pequeña.

**T3. Titular/subtítulo con público objetivo**
- Problema: "proyectos con criterio propio" es abstracto y no dice para quién es.
- Acción: dejar el texto del hero en una constante y añadir una línea corta que nombre al público (docentes, investigadores y profesionales de EdTech). Texto exacto: CONFIRMAR con Jorge; proponer 2 alternativas en un comentario del código.

**T4. Etiquetas del menú**
- Problema: "Perú" y "España" sueltos no explican qué hay detrás.
- Acción: cambiar etiquetas visibles a "Formación · Perú" y "Oposiciones · España" (o versiones cortas equivalentes que quepan en una sola línea). Mantener rutas. Comprobar que el menú no se rompe en tablet (≈ 768–1024 px) y en el menú móvil.

**T5. Línea 3 "Oposiciones · España" presentada como activa**
- Problema: aparece con el mismo peso que las otras dos pese a estar "en preparación", lo que resta credibilidad.
- Acción: reducir su peso visual (tarjeta atenuada o franja "Próximamente"), y sustituir el enlace "Más información" por algo coherente (p. ej. aviso/lista de espera si existe, o quitar el enlace). No eliminar la línea de la arquitectura.

**T6. Contraste y tamaño de microtexto**
- Problema: las etiquetas doradas en mayúsculas espaciadas ("RESEARCH · BUILD · TEACH", "LÍNEAS DE TRABAJO") son pequeñas y de contraste dudoso. Los enlaces de las tarjetas ("Leer artículos") son pequeños.
- Acción: medir contraste con las herramientas del navegador. Objetivo WCAG AA (4,5:1 en texto pequeño): oscurecer el dorado de texto si hace falta (mantener el dorado claro solo para elementos decorativos). Texto de cuerpo ≥ 16 px; secundario ≥ 14 px; enlaces de tarjeta ≥ 14 px.

### P2 — Impacto medio

**T7. Componentes de artículo (preparar, sin publicar contenido)**
Según el contrato de contenido (sección 4):
- Plantilla de página de artículo con el cuerpo: Qué ha pasado / Contexto / Implicaciones educativas / Mi criterio / Fuentes.
- **Distintivo visible** de verificación con el texto exacto: "Contrastado con el texto de la fuente" (nunca "verificado"). Mostrarlo según `verification.status` (`supported` / `partial`; en `partial`, indicar que es parcial).
- Etiqueta "IA asistida" cuando `ai_assisted: true`.
- Bloque **"Mi criterio"** con estilo propio (diferenciado del resto: borde o fondo suave, nombre del autor), porque es donde está el valor editorial.
- Lista de fuentes con enlace, fecha de consulta y estado de contraste.
- Mostrar solo artículos con `status: published`.

**T8. Página de listado con estado vacío**
- Si no hay artículos publicados, mostrar un mensaje cuidado (qué se publicará y cada cuánto) en lugar de una página vacía. Ningún enlace de la portada debe llevar a una página rota o vacía.

**T9. Esquema de contenido**
- Comprobar si existe `src/content.config.ts` (o equivalente) con colección `articulos` validada (Zod). Si no existe o no cumple el contrato, crearla/ajustarla con los campos de la sección 4. La compilación debe fallar si el frontmatter es inválido.

**T10. Pulido de maquetación**
- Subtítulo de la derecha en la sección "Tres líneas, una misma dirección": desalineado respecto al titular; alinearlo a la base del titular o al borde derecho de la rejilla.
- Revisar la consola del navegador: había **4 avisos y 1 incidencia** (pestaña Issues). Identificarlos y corregirlos o documentar por qué se ignoran.

### P3 — Higiene del repositorio y SEO

**T11. Repositorio**
- Rellenar `README.md` (descripción, stack, cómo ejecutar, cómo desplegar, relación con el agente editorial, estructura de contenido).
- Proponer descripción y topics del repositorio en el README (Jorge los aplicará en GitHub).

**T12. SEO y metadatos básicos** (comprobar primero si ya existen)
- `<html lang="es">`, `<title>` y `meta description` por página, Open Graph / Twitter card con imagen, favicon, `sitemap` (integración oficial de Astro), `robots.txt`, `canonical`.
- Contraste y accesibilidad: foco visible en enlaces y botones, estructura de encabezados (un solo `h1`), `aria-label` en el botón de menú móvil.

## 3. Verificación final (checklist)

- [ ] `npm run build` sin errores ni avisos nuevos.
- [ ] Portada correcta en 1920, 1440, 1024, 768 y 440 px.
- [ ] Consola del navegador sin avisos propios.
- [ ] Lighthouse (móvil): Accesibilidad ≥ 95, SEO ≥ 95, Rendimiento ≥ 90.
- [ ] Contraste AA en etiquetas doradas y texto secundario.
- [ ] Ninguna ruta existente ha cambiado.
- [ ] Ningún dato marcado como CONFIRMAR se ha publicado como definitivo.

## 4. Contrato de contenido de artículos (resumen, no cambiar)

Ruta: `src/content/articulos/<slug>.md`

Frontmatter:

```yaml
title: "..."
slug: "yyyy-mm-dd-tema-normalizado"
date: 2026-12-07
lang: es
status: published            # la web solo muestra published
ai_assisted: true
category: "AI & Education"
tags: ["ia", "educacion"]
source_ids: ["sha1:..."]     # el primero es la noticia ancla
source_urls: ["https://..."]
verification:
  status: "supported"        # supported | partial
  reviewed_by: ""
  reviewed_at: ""
summary: "2-3 líneas."
```

Cuerpo: `# título` → `## Qué ha pasado` → `## Contexto` → `## Implicaciones educativas` → `## Mi criterio` (lo redacta Jorge) → `## Fuentes`.

Reglas: la etiqueta visible es "Contrastado con el texto de la fuente"; citas ≤ 25 palabras, máximo 2 por fuente; solo se publica lo que Jorge aprueba al fusionar la PR.

## 5. Fuera de alcance

- Generador de artículos, creación de PR cross-repo y automatización (están en el contrato como trabajo futuro).
- Rediseño completo, cambio de tecnología o de paleta.
- Cualquier cambio en el agente editorial o en la plataforma de formación de Perú.