import { useSyncExternalStore } from 'react'
import type { SceneId, Tone } from '../config/scenes'

/**
 * Estado global mínimo de la experiencia (sin librerías):
 *  - phase: 'intro' mientras corre la introducción, 'ready' después.
 *  - tone / scene: tono de tinta y escena activa (nav y cursor los leen).
 *  - menuOpen: menú experimental abierto.
 */
export interface ExperienceState {
  phase: 'intro' | 'ready'
  tone: Tone
  scene: SceneId
  menuOpen: boolean
}

let state: ExperienceState = { phase: 'intro', tone: 'dark', scene: 'intro', menuOpen: false }
const listeners = new Set<() => void>()

export const experience = {
  get: () => state,
  set(patch: Partial<ExperienceState>) {
    const next = { ...state, ...patch }
    if ((Object.keys(patch) as (keyof ExperienceState)[]).every((k) => next[k] === state[k])) return
    state = next
    listeners.forEach((l) => l())
  },
  subscribe(l: () => void) {
    listeners.add(l)
    return () => listeners.delete(l)
  },
}

export function useExperience<T>(selector: (s: ExperienceState) => T): T {
  return useSyncExternalStore(experience.subscribe, () => selector(state), () => selector(state))
}
