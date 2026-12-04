/**
 * Narrativa cromática de la experiencia.
 * Cada escena define el color del escenario fijo (StageBackground) y el tono de la tinta,
 * que la navegación y el cursor leen para mantener contraste.
 *
 *   intro (papel) → hero (azul) → manifiesto (noche) → socias (cielo, vía azul) → servicios (papel)
 *   → laboratorio (noche, vía azul oscuro) → sistema (cielo, vía azul) → contacto (azul)
 */
export type Tone = 'light' | 'dark'
export type SceneId = 'intro' | 'hero' | 'manifiesto' | 'socias' | 'servicios' | 'laboratorio' | 'sistema' | 'contacto'

export interface SceneDef {
  id: SceneId
  /** Color del escenario (usar valores de la paleta, ver tokens.css) */
  stage: string
  /** 'light' = tinta clara sobre fondo oscuro/azul; 'dark' = tinta oscura */
  tone: Tone
  theme: 'blue' | 'dark' | 'sky' | 'paper'
  /** Color intermedio de la transición (evita grises al interpolar noche → cielo) */
  via?: string
}

export const palette = {
  azul: '#316FD2',
  azulOscuro: '#2A60BC',
  negro: '#000000',
  noche: '#1D1D25',
  gris: '#5E606D',
  grisClaro: '#C1C5D0',
  papel: '#F0F2F1',
  cielo: '#DCE8F4',
  blanco: '#FFFFFF',
} as const

export const scenes: Record<SceneId, SceneDef> = {
  intro: { id: 'intro', stage: palette.papel, tone: 'dark', theme: 'paper' },
  hero: { id: 'hero', stage: palette.azul, tone: 'light', theme: 'blue' },
  manifiesto: { id: 'manifiesto', stage: palette.noche, tone: 'light', theme: 'dark' },
  socias: { id: 'socias', stage: palette.cielo, tone: 'dark', theme: 'sky', via: palette.azul },
  servicios: { id: 'servicios', stage: palette.papel, tone: 'dark', theme: 'paper' },
  laboratorio: { id: 'laboratorio', stage: palette.noche, tone: 'light', theme: 'dark', via: palette.azulOscuro },
  sistema: { id: 'sistema', stage: palette.cielo, tone: 'dark', theme: 'sky', via: palette.azul },
  contacto: { id: 'contacto', stage: palette.azul, tone: 'light', theme: 'blue' },
}
