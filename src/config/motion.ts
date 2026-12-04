/**
 * Motion tokens para GSAP. Espejo de las variables --dur-* y --ease-* de styles/tokens.css.
 * Si cambias un valor aquí, cámbialo también allí (y viceversa).
 */
import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase)

export const ease = {
  /** Salida larga y elegante: entradas de texto y elementos */
  out: CustomEase.create('syna-out', '0.16, 1, 0.3, 1'),
  /** Transiciones de escena, cortinas, máscaras */
  inOut: CustomEase.create('syna-in-out', '0.76, 0, 0.24, 1'),
  /** Trazos dibujados a mano: aceleran y frenan como una lapicera */
  pen: CustomEase.create('syna-pen', 'M0,0 C0.35,0 0.25,1 1,1'),
  /** Hilo que se tensa */
  thread: 'elastic.out(1, 0.45)',
} as const

export const dur = {
  micro: 0.18,
  short: 0.36,
  base: 0.7,
  long: 1.2,
} as const

export const stagger = {
  chars: 0.035,
  words: 0.06,
  lines: 0.1,
} as const

export { gsap, ScrollTrigger, SplitText, useGSAP }
