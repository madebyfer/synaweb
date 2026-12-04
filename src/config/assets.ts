/**
 * REGISTRO DE RECURSOS VISUALES — punto único para sustituir provisionales por definitivos.
 *
 * Cómo reemplazar un recurso:
 *   1. Exporta el archivo con las dimensiones y relación de aspecto indicadas.
 *   2. Guárdalo en la ruta de `file` (carpeta public/assets/<sección>/).
 *   3. Cambia `ready: false` → `ready: true`.
 * El componente <SynaAsset id="…"> mostrará la imagen real en lugar del póster provisional,
 * con la misma caja (aspect-ratio), las mismas animaciones e interacciones.
 *
 * Documentación humana de cada recurso: docs/syna-asset-production.md (mantener sincronizado).
 */

/** Composiciones procedurales disponibles para provisionales (ver components/graphics/Poster.tsx) */
export type PosterKind =
  | 'pinceladas'
  | 'reticula'
  | 'ondas'
  | 'tipografico'
  | 'nudos'
  | 'orbitas'
  | 'dueto'
  | 'afiche'
  | 'tramado'
  | 'collage'
  | 'simbolo'

/** Combinaciones de color (fondo / tinta / acento), siempre de la paleta */
export type PosterTone = 'azul' | 'noche' | 'papel' | 'cielo' | 'blanco'

export interface AssetSpec {
  id: string
  /** Ruta pública del archivo definitivo */
  file: string
  /** false = se muestra el póster provisional */
  ready: boolean
  /** Sección de la web */
  section: 'hero' | 'socias' | 'servicios' | 'laboratorio' | 'sistema' | 'contacto'
  /** Dimensiones recomendadas de exportación (px) */
  size: [number, number]
  /** Relación de aspecto que reserva la caja (no cambiar al sustituir) */
  aspect: string
  format: string
  transparent: boolean
  /** Qué debe mostrar el recurso definitivo */
  description: string
  /** Animaciones/interacciones que recibe (se mantienen al sustituir) */
  animations: string[]
  /** Texto alternativo */
  alt: string
  /** Provisional procedural */
  placeholder: { kind: PosterKind; tone: PosterTone; seed: number; glyph?: string }
}

const lab = (
  id: string,
  seed: number,
  kind: PosterKind,
  tone: PosterTone,
  description: string,
  alt: string,
  glyph?: string,
): AssetSpec => ({
  id,
  file: `/assets/laboratorio/${id}.webp`,
  ready: false,
  section: 'laboratorio',
  size: [1200, 1500],
  aspect: '4 / 5',
  format: 'WebP (+ AVIF opcional), calidad 80',
  transparent: false,
  description,
  animations: ['vuelo en profundidad (túnel 3D, translateZ con scroll)', 'parallax con el ratón', 'zoom suave del interior al pasar el cursor'],
  alt,
  placeholder: { kind, tone, seed, glyph },
})

export const assets = {
  /* ---------- Laboratorio (túnel 3D) ---------- */
  'lab-branding': lab('lab-branding', 11, 'simbolo', 'azul', "Sistema de identidad conceptual: símbolo, logotipo, paleta y aplicaciones sobre papel. Lámina editorial.", "Concepto de branding: identidad para una marca imaginaria"),
  'lab-direccion': lab('lab-direccion', 23, 'collage', 'papel', "Moodboard de dirección de arte: collage de fotografía propia, recortes, tipografía y trazos.", "Concepto de dirección de arte: collage editorial"),
  'lab-campana': lab('lab-campana', 37, 'afiche', 'noche', "Afiche experimental de una campaña digital ficticia: titular en dos tiempos, sticker y trazo.", "Concepto de marketing digital: afiche de campaña", "!"),
  'lab-inmersiva': lab('lab-inmersiva', 41, 'orbitas', 'noche', "Captura o GIF de una experiencia web inmersiva (como esta) en marco plano.", "Experimento: experiencia web inmersiva"),
  'lab-desarrollo': lab('lab-desarrollo', 53, 'reticula', 'cielo', "Sistema de componentes de una web: retícula, módulos y anotaciones a mano.", "Concepto de desarrollo digital: sistema de componentes"),
  'lab-ecommerce': lab('lab-ecommerce', 67, 'tipografico', 'blanco', "Tienda conceptual: fichas de producto, carrito y empaque, composición plana.", "Concepto de e-commerce: tienda para un producto imaginario", "$"),
  'lab-ia': lab('lab-ia', 79, 'pinceladas', 'azul', "IA aplicada con criterio: un asistente que redacta con la voz de una marca y una persona que revisa. Sin robots.", "Experimento de IA aplicada: asistente con voz de marca"),
  'lab-automatizacion': lab('lab-automatizacion', 83, 'nudos', 'papel', "Flujo de trabajo automatizado (mensaje, orden, respuesta) dibujado con trazos de marca.", "Demo de automatización: flujo de trabajo"),
  'lab-datos': lab('lab-datos', 97, 'tramado', 'cielo', "Visualización de datos con la paleta SYNA y un resumen en lenguaje simple.", "Concepto de análisis de datos: tablero editorial"),

  /* ---------- Hero (diorama 3D): stickers del collage ---------- */
  'hero-sticker-a': {
    id: 'hero-sticker-a',
    file: '/assets/hero/hero-sticker-a.webp',
    ready: false,
    section: 'hero',
    size: [800, 1000],
    aspect: '4 / 5',
    format: 'WebP',
    transparent: false,
    description: 'FotoSticker del proceso: manos trabajando sobre bocetos/pantalla, blanco y negro, foto real (no stock).',
    animations: ['capa media del diorama (parallax 3D con el ratón)', 'entra volando desde el fondo', 'sale despedida hacia fuera con el scroll'],
    alt: 'Proceso de trabajo en SYNA',
    placeholder: { kind: 'ondas', tone: 'cielo', seed: 101 },
  },
  'hero-sticker-b': {
    id: 'hero-sticker-b',
    file: '/assets/hero/hero-sticker-b.webp',
    ready: false,
    section: 'hero',
    size: [800, 800],
    aspect: '1 / 1',
    format: 'WebP',
    transparent: false,
    description: 'FotoSticker: detalle de una pieza de marca de SYNA (post, manual, paleta) fotografiada sobre papel.',
    animations: ['capa media del diorama (parallax 3D con el ratón)', 'entra volando desde el fondo', 'sale despedida hacia fuera con el scroll'],
    alt: 'Detalle de una pieza de marca',
    placeholder: { kind: 'pinceladas', tone: 'noche', seed: 202 },
  },
  'hero-sticker-c': {
    id: 'hero-sticker-c',
    file: '/assets/hero/hero-sticker-c.webp',
    ready: false,
    section: 'hero',
    size: [800, 1000],
    aspect: '4 / 5',
    format: 'WebP',
    transparent: false,
    description: 'FotoSticker: retrato de una de las socias en acción (pizarra, notebook), blanco y negro.',
    animations: ['capa media del diorama (parallax 3D con el ratón)', 'entra volando desde el fondo', 'sale despedida hacia fuera con el scroll'],
    alt: 'Una de las socias de SYNA trabajando',
    placeholder: { kind: 'reticula', tone: 'blanco', seed: 303 },
  },

  /* ---------- Servicios (prisma 3D) ---------- */
  'svc-learn': {
    id: 'svc-learn',
    file: '/assets/servicios/svc-learn.webp',
    ready: false,
    section: 'servicios',
    size: [1000, 1000],
    aspect: '1 / 1',
    format: 'SVG (preferido) o WebP con transparencia',
    transparent: true,
    description: 'Ilustración/emblema de SYNA Learn: una mano que aprende a trazar (pincel guiado). Trazo de pincel coherente con el logo.',
    animations: ['gira con la cara del prisma (rotateY)', 'leve parallax interno con el ratón'],
    alt: 'Emblema de SYNA Learn',
    placeholder: { kind: 'pinceladas', tone: 'azul', seed: 5 }, // transparente: tinta blanca sobre la cara azul
  },
  'svc-partner': {
    id: 'svc-partner',
    file: '/assets/servicios/svc-partner.webp',
    ready: false,
    section: 'servicios',
    size: [1000, 1000],
    aspect: '1 / 1',
    format: 'SVG (preferido) o WebP con transparencia',
    transparent: true,
    description: 'Ilustración/emblema de SYNA Partner: dos trazos que avanzan juntos (acompañamiento). Trazo de pincel coherente con el logo.',
    animations: ['gira con la cara del prisma (rotateY)', 'leve parallax interno con el ratón'],
    alt: 'Emblema de SYNA Partner',
    placeholder: { kind: 'dueto', tone: 'noche', seed: 9 }, // transparente: tinta blanca sobre la cara noche
  },

  /* ---------- Quiénes somos: cartas de las socias ---------- */
  'socia-1': {
    id: 'socia-1',
    file: '/assets/socias/socia-1.webp',
    ready: false,
    section: 'socias',
    size: [900, 1200],
    aspect: '3 / 4',
    format: 'WebP',
    transparent: false,
    description: 'Retrato REAL de la socia 1, blanco y negro, encuadre medio, misma luz y fondo que la otra socia. Nunca stock.',
    animations: ['carta que entra girando desde el lateral con el scroll', 'se inclina en 3D hacia el cursor', 'se da vuelta (rotateY 180°) al tocarla'],
    alt: 'Retrato de una de las socias de SYNA (pendiente)',
    placeholder: { kind: 'pinceladas', tone: 'blanco', seed: 501 },
  },
  'socia-2': {
    id: 'socia-2',
    file: '/assets/socias/socia-2.webp',
    ready: false,
    section: 'socias',
    size: [900, 1200],
    aspect: '3 / 4',
    format: 'WebP',
    transparent: false,
    description: 'Retrato REAL de la socia 2, blanco y negro, encuadre medio, misma luz y fondo que la otra socia. Nunca stock.',
    animations: ['carta que entra girando desde el lateral con el scroll', 'se inclina en 3D hacia el cursor', 'se da vuelta (rotateY 180°) al tocarla'],
    alt: 'Retrato de una de las socias de SYNA (pendiente)',
    placeholder: { kind: 'collage', tone: 'blanco', seed: 602 },
  },

  /* ---------- Contacto ---------- */
  'contacto-socias': {
    id: 'contacto-socias',
    file: '/assets/contacto/contacto-socias.webp',
    ready: false,
    section: 'contacto',
    size: [1200, 1500],
    aspect: '4 / 5',
    format: 'WebP con transparencia (recorte) o PNG',
    transparent: true,
    description: 'FotoSticker: fotografía real de las dos socias en blanco y negro, recortada, con borde blanco grueso. Nunca foto de stock.',
    animations: ['entra girando (rotate) con el scroll', 'se inclina en 3D hacia el cursor (rotateX/rotateY)', 'borde blanco tipo sticker'],
    alt: 'Las socias de SYNA',
    placeholder: { kind: 'dueto', tone: 'blanco', seed: 2 }, // sobre el fondo blanco del sticker
  },
} satisfies Record<string, AssetSpec>

export type AssetId = keyof typeof assets
export const getAsset = (id: AssetId): AssetSpec => assets[id]
