import { useEffect, useRef } from 'react'
import { gsap } from '../../config/motion'
import { useExperience } from '../../hooks/useExperience'
import { useFinePointer } from '../../hooks/useFinePointer'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './Cursor.css'

/**
 * Cursor propio: un punto (la sinapsis) y un anillo que lo sigue con retraso.
 * - Sobre enlaces/botones el anillo crece.
 * - Sobre elementos con data-cursor="Texto" muestra esa palabra (p. ej. «Arrastrar»).
 * Solo en punteros finos y sin prefers-reduced-motion. En táctiles no existe.
 */
export function Cursor() {
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const enabled = fine && !reduced
  const root = useRef<HTMLDivElement>(null)
  const tone = useExperience((s) => (s.menuOpen ? 'light' : s.phase === 'intro' ? 'dark' : s.tone))

  useEffect(() => {
    if (!enabled) return
    const el = root.current!
    const dot = el.querySelector<HTMLElement>('.cursor__dot')!
    const ring = el.querySelector<HTMLElement>('.cursor__ring')!
    const label = el.querySelector<HTMLElement>('.cursor__label')!
    document.documentElement.classList.add('has-cursor')

    const dx = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3' })
    const dy = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3' })
    const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' })
    const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' })

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      el.classList.add('is-visible')
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
    }
    const over = (e: PointerEvent) => {
      const t = (e.target as Element).closest<HTMLElement>('[data-cursor], a, button')
      const text = t?.dataset.cursor
      el.dataset.state = !t ? '' : text && text !== 'hover' ? 'label' : 'hover'
      label.textContent = text && text !== 'hover' ? text : ''
    }
    const down = () => el.classList.add('is-down')
    const up = () => el.classList.remove('is-down')
    const leave = () => el.classList.remove('is-visible')

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div ref={root} className="cursor" data-tone={tone} aria-hidden="true">
      <div className="cursor__ring">
        <span className="cursor__label" />
      </div>
      <div className="cursor__dot" />
    </div>
  )
}
