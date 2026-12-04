import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../config/motion'

let instance: Lenis | null = null

/** Acceso global (null si el scroll suave está desactivado). */
export const getLenis = () => instance

/**
 * Scroll suave sincronizado con ScrollTrigger mediante el ticker de GSAP.
 * Se desactiva con prefers-reduced-motion (scroll nativo).
 */
export function useLenis(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, touchMultiplier: 1.2 })
    instance = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      instance = null
    }
  }, [enabled])
}

/** Bloquea/desbloquea el scroll (intro, menú abierto). */
export function setScrollLocked(locked: boolean) {
  document.body.classList.toggle('is-locked', locked)
  // Siempre por CSS (la intro bloquea ANTES de que exista Lenis: si solo se desbloqueara
  // vía Lenis, el overflow:hidden quedaría puesto y el scroll táctil nativo se bloquearía).
  document.documentElement.style.overflow = locked ? 'hidden' : ''
  if (instance) {
    if (locked) instance.stop()
    else instance.start()
  }
}

export function scrollToTarget(target: string | HTMLElement) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
  if (!el) return
  if (instance) instance.scrollTo(el, { duration: 1.4 })
  else el.scrollIntoView({ behavior: 'auto' })
}
