# PROYECTO JORGE OSCANOA
## AI & Education Lab

**Marca:** Jorge Oscanoa | AI & Education Lab  
**Lema:** Research · Build · Teach  
**Dominio previsto:** jorgeoscanoa.com  
**Objetivo profesional:** consolidar una presencia reconocida en inteligencia artificial educativa e innovación.

---

## 1. Visión

Quiero construir un ecosistema digital propio bajo mi marca personal, Jorge Oscanoa.

La finalidad es conectar mi actividad como ingeniero de software, docente e innovador educativo mediante una plataforma web central.

No quiero crear simplemente un blog ni una página corporativa. Quiero disponer de un espacio propio donde pueda publicar investigaciones, presentar proyectos tecnológicos y ofrecer formación docente.

La marca personal será el elemento común de todas las iniciativas.

La web matriz será independiente del agente editorial actual.

## 2. Arquitectura general

El ecosistema tendrá dos componentes tecnológicos principales:

### A. Agente editorial

Es un proyecto existente y debe conservar su funcionamiento.

Actualmente realiza tareas de investigación y recopilación de información sobre educación e inteligencia artificial.

Entre sus funcionalidades existentes se encuentran:

- Monitorización de fuentes y feeds.
- Recopilación de noticias.
- Clasificación y selección de información.
- Procesamiento de contenidos.
- Verificación de datos mediante citas literales y referencias.
- Generación de briefings con noticias seleccionadas.
- Preparación de un plan de audios.
- Generación de documentos Markdown.
- Automatización programada, principalmente los sábados.

El pipeline actual genera un briefing de aproximadamente 12 noticias seleccionadas, con referencias y citas verificadas.

Es importante conservar el sistema de verificación documental: las afirmaciones deben poder rastrearse hasta sus fuentes originales.

La generación de artículos editoriales completos para publicación web será una funcionalidad nueva, que se estudiará después de estabilizar el pipeline actual.

### B. Web matriz

Será un proyecto independiente.

Nombre:

**Jorge Oscanoa | AI & Education Lab**

Dominio previsto:

`jorgeoscanoa.com`

Despliegue inicial previsto: Netlify.

La web tendrá como finalidad:

- Presentar mi identidad profesional.
- Publicar artículos de investigación y análisis.
- Mostrar proyectos tecnológicos educativos.
- Centralizar mis plataformas formativas.
- Facilitar el acceso a recursos y cursos.
- Crear una presencia digital propia.

El agente editorial y la web se comunicarán mediante archivos Markdown y un proceso controlado de integración.

No quiero convertir ambos proyectos en una aplicación monolítica.

## 3. Tres líneas de actividad

### Línea 1. AI & Education

Será la publicación digital especializada en inteligencia artificial, tecnología y educación.

Público:

- Docentes.
- Investigadores.
- Profesionales de EdTech.
- Formadores.
- Personas interesadas en IA aplicada al aprendizaje.

Temas:

- Inteligencia artificial educativa.
- Investigación.
- Teaching & Learning.
- Evaluación educativa.
- Tecnología educativa.
- Agentes de IA.
- Innovación pedagógica.
- Ética y regulación.

La primera versión de la publicación se desarrollará en español.

La arquitectura deberá permitir incorporar inglés posteriormente, sin obligarnos a duplicar el trabajo editorial desde el inicio.

Los artículos deberán aportar análisis propio, contexto, implicaciones educativas y criterio profesional.

No quiero publicar simples copias o traducciones de noticias de terceros.

### Línea 2. Formación docente — Perú

Existe una plataforma desarrollada y probada con aproximadamente 50 profesores matriculados.

Proyecto:

`ascenso-docente-platform`

Tecnologías documentadas:

- React.
- Vite.
- Node.js.
- Express.
- MongoDB Atlas.
- JWT.
- Groq.

Incluye banco de preguntas, práctica, simulacros, historial, administración y asistente de IA denominado Teach.

La plataforma está orientada a la preparación del Concurso de Ascenso Docente de Inglés.

El README documenta 300 preguntas de 2021 a 2025.

Esta línea podrá incorporar:

- Noticias de nombramiento y ascenso.
- Recursos educativos.
- Orientaciones de preparación.
- Simulacros gratuitos.
- Cursos.
- Suscripciones.
- Acceso a la plataforma existente.

Antes de comercializar nuevamente el banco completo, se debe cerrar la verificación pendiente de preguntas contra fuentes primarias.

La web matriz actuará inicialmente como punto de entrada y no reemplazará la aplicación existente.

### Línea 3. Oposiciones docentes — España

Se plantea como una futura línea de formación.

El enfoque inicial estará relacionado con oposiciones docentes de Informática y Tecnología.

Posibles contenidos:

- Convocatorias.
- Temarios.
- Normativa.
- Programaciones didácticas.
- Supuestos prácticos.
- Preparación de pruebas.
- Recursos docentes.

Esta línea debe permanecer separada editorialmente de la preparación peruana.

Su desarrollo se realizará cuando se haya validado la oportunidad y revisado las condiciones legales y administrativas aplicables.

## 4. Estrategia editorial

El agente actual debe seguir siendo el motor de investigación.

La evolución prevista tendrá dos niveles:

**Nivel 1: investigación y briefing.**

Conservar y estabilizar el sistema actual, incluidas las citas literales y las referencias verificables.

**Nivel 2: producción editorial.**

En una fase posterior, utilizar los briefings como materia prima para elaborar artículos propios en Markdown.

Los artículos deberán incluir:

- Título.
- Fecha.
- Resumen.
- Categoría.
- Contenido analítico.
- Contexto.
- Implicaciones educativas.
- Criterio profesional.
- Citas breves.
- Fuentes originales enlazadas.

Los documentos Markdown serán la fuente original de publicación.

La web generará las páginas HTML mediante un proceso reproducible de construcción estática.

La IA no debe inventar referencias ni generar artículos que reproduzcan extensamente el contenido de fuentes protegidas.

## 5. Publicación y aprobación

La publicación debe estar controlada por el propietario del proyecto.

Flujo deseado a medio plazo:

1. El agente genera el briefing.
2. El sistema editorial prepara los artículos Markdown.
3. Los borradores se incorporan al repositorio de la web mediante una Pull Request.
4. Se genera una previsualización.
5. Jorge revisa el contenido.
6. Al aprobar y fusionar la PR, se publica mediante el despliegue de Netlify.

No se publicarán automáticamente artículos sin aprobación.

Cada artículo tendrá un slug único para evitar duplicados.

## 6. Arquitectura tecnológica prevista

Repositorios iniciales:

- Repositorio actual del agente editorial.
- Nuevo repositorio independiente para la web matriz.

No crear un tercer repositorio de contenidos salvo que exista una necesidad técnica justificada.

Tecnologías posibles para la web:

- Astro.
- Markdown.
- GitHub.
- GitHub Actions.
- Netlify.

La elección definitiva dependerá de la auditoría y de los requisitos reales.

Las aplicaciones con backend podrán permanecer en sus infraestructuras actuales.

## 7. Estrategia de crecimiento

La prioridad inicial es construir una presencia digital profesional y sostenible.

A medio plazo:

- Publicación semanal.
- Artículos de análisis.
- Newsletter.
- Vídeo resumen semanal.
- Podcast.
- Distribución en LinkedIn y YouTube.

No quiero depender de grabar un vídeo por cada artículo.

La intención es aprovechar los contenidos investigados durante la semana para producir un resumen audiovisual conjunto.

## 8. Principios del proyecto

- Conservar el trabajo ya realizado.
- Priorizar estabilidad antes que nuevas funcionalidades.
- No reconstruir sistemas que funcionan.
- No introducir complejidad innecesaria.
- Mantener separados agente y web.
- Preservar la trazabilidad de las fuentes.
- Mantener Markdown como fuente original.
- Exigir aprobación humana antes de publicar.
- Priorizar la calidad editorial sobre la cantidad.
- Desarrollar las líneas de negocio progresivamente.

**Objetivo principal:** construir una presencia digital propia bajo Jorge Oscanoa, conectando investigación, desarrollo tecnológico y formación docente.