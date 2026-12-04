/**
 * Trazos a mano de SYNA (manual › 7 «Trazo»): rayitas, doble subrayado, flecha, círculo y ola.
 * Uno o dos por escena, nunca como relleno. Son paths abiertos para animarlos con DrawSVG.
 * PROVISIONALES: sustituir por trazos dibujados con tableta (docs/asset-requirements.md › A-05).
 */
export const STROKES = {
  /** Tachado sobre una palabra · viewBox 0 0 300 40 */
  tachado: { viewBox: '0 0 300 40', paths: ['M4 24C48 20 92 26 140 19 188 12 236 22 296 15'] },
  /** Doble subrayado · viewBox 0 0 300 40 */
  dobleSubrayado: {
    viewBox: '0 0 300 40',
    paths: ['M6 12C70 8 150 14 220 9 250 7 276 9 294 8', 'M22 30C90 25 160 31 232 26 256 24 274 26 286 25'],
  },
  /** Círculo a mano alrededor de una palabra · viewBox 0 0 300 120 */
  circulo: {
    viewBox: '0 0 300 120',
    paths: ['M168 10C92 4 10 22 8 60c-2 40 92 54 176 48 74-5 112-26 108-56-4-30-74-46-156-40'],
  },
  /** Flecha curva hacia abajo-derecha · viewBox 0 0 120 120 */
  flecha: {
    viewBox: '0 0 120 120',
    paths: ['M12 10C14 52 40 86 96 100', 'M74 84C84 92 92 97 98 100 92 104 84 110 78 116'],
  },
  /** Ola · viewBox 0 0 400 40 */
  ola: { viewBox: '0 0 400 40', paths: ['M4 22C30 6 52 6 78 22S126 38 152 22 200 6 226 22 274 38 300 22 348 6 374 22 392 30 396 26'] },
  /** Rayitas de énfasis · viewBox 0 0 60 60 */
  rayitas: { viewBox: '0 0 60 60', paths: ['M10 40L22 50', 'M24 22L42 30', 'M40 6L48 22'] },
} as const

export type StrokeName = keyof typeof STROKES
