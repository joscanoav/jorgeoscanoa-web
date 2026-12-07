# Arquitectura (acordada)

Estado: acordado en chat (2026-12-07). Este documento define el contrato de trabajo para la siguiente etapa. No implementa el generador de artículos ni la PR.

## 1. Contexto y alcance
- `docs/PROYECTO.md` define la visión. El agente editorial y la web son repositorios separados.
- La robustez del pipeline (presupuesto global, informe preliminar, aviso por correo) ya está implementada y no se reabre salvo fallo real.
- Principio: conservar lo que funciona; Markdown como fuente; trazabilidad de fuentes; aprobación humana antes de publicar.

## 2. Pipeline actual (resumen verificado)
`main.py` orquesta: recogida (arXiv, Google News RSS, Bing News RSS, feeds `sources.yaml`) -> ventana 7 días + dedupe -> filtro estricto IA+educación -> reevaluación Groq (1-5, descarta <4; fallback por palabras clave) -> selección (máx. 60, máx. 10/fuente, prioridad fuentes directas) -> descarga de texto real (trafilatura/abstract/descripción YouTube) -> selección de briefing (agrupa historias, ranking 1-10 Groq, máx. 12) -> informe preliminar -> verificación de afirmaciones con evidencia (`verificar.py`) -> informes finales. `send_email.py` envía el informe principal más reciente y adjunta briefing/prompts si existen; si no hay informe, envía aviso.

Salidas reales en `informes/`:
- `AAAA-MM-DD.md` (informe principal con leyenda, resumen de verificación, índice, ítems con texto y bloque de verificación, fuentes para NotebookLM).
- `AAAA-MM-DD-titulares.md` (solo titulares; no NotebookLM).
- `AAAA-MM-DD-briefing.md` y `AAAA-MM-DD-prompts-notebooklm.md` (cuando se generan).

## 3. Contrato de artículo (futuro generador)
- **Unidad:** 1 artículo por tema, anclado en **una noticia principal** (la mejor verificada) + 1-3 noticias de apoyo del mismo tema. Frecuencia inicial: 1 por semana.
- **Selección del ancla:** Jorge la elige entre las noticias `respaldado`/`parcial` del briefing. El `slug` y el `source_id` principal salen de la noticia ancla.
- **Idioma:** español (ES). **Extensión:** 600-900 palabras.
- **Ruta en web (repo aparte):** `src/content/articulos/<slug>.md` con esquema estricto.
- **Fuente de verdad:** el **JSON estructurado** de la ejecución es la trazabilidad; el Markdown del artículo es la publicación. Todo claim sensible debe trazarse a fuente/verificación.

### Frontmatter acordado
```yaml
---
title: "..."
slug: "yyyy-mm-dd-tema-normalizado"   # determinista, único; deriva de la noticia ancla
date: 2026-12-07
lang: es
status: published                       # dentro de la PR; la fusión de la PR es la aprobación. La web solo muestra published.
ai_assisted: true
category: "AI & Education"
tags: ["ia", "educacion"]
source_ids:                             # dedupe/trazabilidad; el primero es la noticia ancla (hash estable de URL canónica/origen)
  - "sha1:<url-canonica-ancla>"
  - "sha1:<url-canonica-apoyo-1>"
source_urls:
  - "https://..."                       # ancla primero
  - "https://..."
verification:
  status: "supported"                   # supported | partial (según la verificación de la ancla/fuentes)
  reviewed_by: ""
  reviewed_at: ""
summary: "2-3 líneas."
---
```

### Cuerpo acordado
```md
# {title}

## Qué ha pasado
[Hechos verificables, con atribución. Anclado en la noticia principal; apoyo solo si añade contexto verificable.]

## Contexto
[Contexto técnico/educativo.]

## Implicaciones educativas
[Impacto en práctica docente, centros, alumnado, política.]

## Mi criterio
<!-- El agente NO redacta esta sección. Deja este esqueleto para que lo complete Jorge. -->
- ¿Qué significa esto para mi contexto docente o profesional?
- ¿Qué oportunidad o riesgo práctico veo?
- ¿Qué evidencia faltaría para tener más confianza?
- ¿Qué haría yo mañana en el aula o en un proyecto?

## Fuentes
- [Medio - Título](URL) — consultado YYYY-MM-DD. Contrastado con el texto de la fuente: sí/parcial.
```

### Reglas editoriales/verificación
- Citas textuales: máximo 25 palabras, entrecomilladas, con atribución y enlace; máximo 2 citas por fuente.
- Toda cifra o hecho sensible enlaza a su fuente.
- **Umbral de inclusión:** solo afirmaciones/noticias `respaldado` o `parcial` con evidencia. Se bloquean: `contradicho`, `no verificado`, `solo titular`, `tiempo agotado`/límite no verificado. La noticia ancla debe ser `respaldado` o `parcial`.
- **Redacción en la web:** la etiqueta visible será "Contrastado con el texto de la fuente" (no "verificado").
- **Regla de autoría factual:** todo hecho que el artículo afirme sin atribuir lo comprueba Jorge en la fuente original antes de aprobar/publicar.
- La IA no inventa referencias ni reproduce extensamente contenido de fuentes protegidas.
- `Mi criterio` lo redacta Jorge; el agente deja solo preguntas guía.

## 4. Integración con web (futuro, repo aparte)
- Flujo: el agente genera borrador `.md` conforme al contrato -> rama/PR en repo web con el archivo en `src/content/articulos/<slug>.md` -> vista previa Netlify en la PR -> revisión humana -> **merge = publicación** (la web despliega y solo muestra `status: published`).
- **PR cross-repo:** fine-grained PAT limitado al repo web, permisos mínimos: `Contents: Read/Write`, `Pull requests: Read/Write`, `Metadata: Read`; con caducidad. Ejecución manual al principio; automatización semanal se decide más adelante.
- **Duplicados/idempotencia:** clave = `slug` determinista + `source_id` principal de la noticia ancla (hash estable de URL canónica/origen). Antes de crear: buscar archivo con mismo slug/id y PR abierta con misma clave; si existe borrador abierto, actualizarlo; **nunca tocar un artículo publicado**. Mismo `source_id` ancla ya publicado => no crear duplicado.

## 5. Controles de adopción
- 2 sábados estables (pipeline actual sin regresiones).
- 1 artículo generado/revisado a mano (flujo completo).
- 4 artículos a mano.
- Solo entonces decidir qué automatizar (PR, frecuencia, generador).

## 6. Trabajo futuro (no implementar ahora)
- Guardar por ejecución un **JSON estructurado** (noticias, afirmaciones, evidencia, fuente primaria, URLs, estado de verificación) como fuente de verdad/trazabilidad para generar artículos.
- Generador de artículos Markdown desde ese JSON (con guardrails del contrato).
- Creación de PR cross-repo al repo web (manual primero).
- Automatización semanal de la PR (decisión posterior, tras controles de adopción).
- Validación automática del esquema/frontmatter y de reglas de citas/enlaces antes de abrir PR.
