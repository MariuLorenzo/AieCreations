/**
 * Categorías activas del filtro "Tipo / Despliegue".
 * Más adelante podés sumar nuevas (ej: "Automatización / IA", "Recurso / Prompt")
 * agregándolas acá y asignándolas a tus proyectos.
 */
export const CREATION_TYPES = [
  'Video',
  'Web desplegada',
  'Repositorio',
  'Prototipo UX',
];

export const VIDEO_AUTHORSHIP_NOTE =
  'Producción, guión y postproducción propias.';

/**
 * Catálogo de AIE Creations.
 *
 * CÓMO SUMAR UN VIDEO DE YOUTUBE NO LISTADO:
 * 1. Subí el video a YouTube como "No listado" (Unlisted).
 * 2. Copiá el ID del enlace (ej: de https://youtu.be/AbCdEf12345 el ID es "AbCdEf12345").
 * 3. Pegalo en el campo `youtubeId` del video correspondiente.
 *
 * CÓMO SUMAR MINIATURAS DE WEBS / FIGMA:
 * 1. Guardá la imagen optimizada (WebP/PNG) en `public/thumbnails/`.
 * 2. Escribí la ruta en `thumbnail` (ej: "/thumbnails/mi-web.webp").
 */
export const CREATIONS = [
  // --- 3 ESPACIOS LISTOS PARA TUS VIDEOS (YouTube No listado) ---
  {
    id: 'video-ia-1',
    type: 'Video',
    title: 'Video IA #1 — Título pendiente',
    subtitle: 'Curso de Inteligencia Artificial',
    description:
      'Espacio reservado para tu primer video en YouTube No listado. Completá el título, la descripción y pegá el ID en `youtubeId`.',
    credit: VIDEO_AUTHORSHIP_NOTE,
    areas: ['creacion-diseno-arte', 'versatilidad-curiosidad'],
    youtubeId: '',
    duration: 'Pendiente',
    links: [],
  },
  {
    id: 'video-ia-2',
    type: 'Video',
    title: 'Video IA #2 — Título pendiente',
    subtitle: 'Curso de Inteligencia Artificial',
    description:
      'Espacio reservado para tu segundo video en YouTube No listado. Ideal para mostrar narración visual, montaje e integración con herramientas de IA.',
    credit: VIDEO_AUTHORSHIP_NOTE,
    areas: ['creacion-diseno-arte', 'mirada-interdisciplinaria'],
    youtubeId: '',
    duration: 'Pendiente',
    links: [],
  },
  {
    id: 'video-ia-3',
    type: 'Video',
    title: 'Video IA #3 — Título pendiente',
    subtitle: 'Curso de Inteligencia Artificial',
    description:
      'Espacio reservado para tu tercer video en YouTube No listado. Podés asociarlo con cualquiera de las 8 áreas desde `src/data/creations.js`.',
    credit: VIDEO_AUTHORSHIP_NOTE,
    areas: ['creacion-diseno-arte', 'enfoque-psicosocial-humano'],
    youtubeId: '',
    duration: 'Pendiente',
    links: [],
  },

  // --- ENLACES REALES BASE (editá, duplicá o reemplazá con todas tus webs y Figma) ---
  {
    id: 'web-portfolio-v1',
    type: 'Web desplegada',
    title: 'Portfolio Personal v1 (HTML/CSS/JS)',
    subtitle: 'IFTS N°29 · Desarrollo Front End',
    description:
      'Primera versión estática desplegada en Vercel, construida con HTML5, CSS3 y JavaScript vanilla. Base visual de AIE Creations.',
    areas: [
      'desarrollo-full-stack',
      'diseno-ux-ui',
      'creacion-diseno-arte',
    ],
    thumbnail: '/img/aie-logo.webp',
    thumbnailAlt: 'Logotipo de AIE Creations',
    links: [
      { label: 'Visitar web', url: 'https://mariu-lorenzo.vercel.app/' },
    ],
  },
  {
    id: 'repo-aie-creations',
    type: 'Repositorio',
    title: 'Código de AIE Creations en GitHub',
    subtitle: 'Vite + React · Serverless Function',
    description:
      'Repositorio público de este sitio con arquitectura React, filtros combinados y envío de contacto mediante Vercel Functions + Resend.',
    areas: ['desarrollo-full-stack', 'logica-resolucion'],
    thumbnail: '',
    thumbnailAlt: '',
    links: [
      {
        label: 'Ver repositorio',
        url: 'https://github.com/MariuLorenzo/AieCreations',
      },
      {
        label: 'Perfil GitHub',
        url: 'https://github.com/MariuLorenzo',
      },
    ],
  },
  {
    id: 'figma-placeholder-1',
    type: 'Prototipo UX',
    title: 'Prototipo UX/UI en Figma — Pendiente de enlace',
    subtitle: 'Diseño centrado en el usuario',
    description:
      'Espacio listo para sumar tus prototipos y wireframes de Figma con su miniatura en `public/thumbnails/` y el enlace directo.',
    areas: [
      'diseno-ux-ui',
      'enfoque-psicosocial-humano',
      'flexibilidad-liderazgo',
    ],
    thumbnail: '',
    thumbnailAlt: '',
    links: [],
  },
];
