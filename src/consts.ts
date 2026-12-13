export const SITE = {
  name: 'Jorge Oscanoa | AI & Education Lab',
  shortName: 'Jorge Oscanoa',
  labName: 'AI & Education Lab',
  lema: 'Research · Build · Teach',
  description:
    'Espacio personal de Jorge Oscanoa sobre inteligencia artificial educativa, innovación y formación docente.',
  url: 'https://jorgeoscanoa.com',
  locale: 'es',
  // Preparado para i18n futuro (sin duplicar contenido ahora)
  locales: ['es'] as const,
  defaultLocale: 'es' as const,
};

// Autor de la sección editorial "Mi criterio".
export const AUTHOR = 'Jorge Oscanoa';

// Texto del hero de la portada (T3: público objetivo).
// Alternativas de redacción para la línea de público (se usa la primera):
//   1) "Para docentes, investigadores y profesionales de EdTech."
//   2) "Dirigido a docentes, investigadores y profesionales de EdTech."
export const HERO = {
  subtitle: 'Inteligencia artificial, educación y proyectos con criterio propio.',
  audience: 'Para docentes, investigadores y profesionales de EdTech.',
  lead: 'Ingeniero de software y docente de Formación Profesional. Investigo cómo la inteligencia artificial puede mejorar la educación, construyo herramientas para ello y comparto lo que aprendo con otros docentes.',
};

// Franja de credibilidad bajo los botones del hero (T2, versión reducida: una sola cifra).
// CONFIRMAR cifra actual.
export const HERO_FIGURE = {
  figure: '~50',
  label: 'docentes matriculados en la plataforma de formación',
};

export const NAV = [
  { href: '/', label: 'Inicio' },
  { href: '/ai-education/', label: 'AI & Education' },
  { href: '/peru/', label: 'Formación · Perú' },
  { href: '/espana/oposiciones/', label: 'Oposiciones · España' },
  { href: '/proyectos/', label: 'Proyectos' },
  { href: '/sobre-mi/', label: 'Sobre mí' },
  { href: '/contacto/', label: 'Contacto' },
];

export const LINKS = {
  // Enlace configurable a la plataforma existente (Línea 2)
  plataformaPeru: 'https://ascenso-docente-platform.onrender.com/',
  jorgeTwin: 'https://jorgetwin.onrender.com/',
  // CONFIRMAR permiso del centro para enlazar.
  tallerGemini: 'https://geminienelaula.netlify.app/',
  email: '[PENDIENTE: correo de contacto]',
  linkedin: '[PENDIENTE: perfil LinkedIn]',
  youtube: 'https://www.youtube.com/@jorgeoscanoaai',
};

export const LEGAL = {
  responsable: '[PENDIENTE: nombre y datos del responsable]',
  domicilio: '[PENDIENTE]',
  contactoPrivacidad: '[PENDIENTE: correo de privacidad]',
  ultimaActualizacion: '2026-12-07',
};
