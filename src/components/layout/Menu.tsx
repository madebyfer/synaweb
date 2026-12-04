import { useEffect, useRef } from 'react'
import { gsap, useGSAP, ease, SplitText } from '../../config/motion'
import { experience, useExperience } from '../../hooks/useExperience'
import { scrollToTarget, setScrollLocked } from '../../hooks/useLenis'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { brand, nav as copy } from '../../config/content'
import './Menu.css'

/** Cortina líquida: tres estados del mismo path (misma estructura para que GSAP interpole). */
const CURTAIN = {
  hidden: 'M0 0H100V0Q50 0 0 0Z',
  mid: 'M0 0H100V45Q50 100 0 45Z',
  full: 'M0 0H100V100Q50 100 0 100Z',
}

/**
 * Menú experimental.
 * Entra como una cortina doble (azul → noche). Un hilo recorre la lista
 * y se curva hacia la opción que tienes debajo del cursor o del foco.
 */
export function Menu() {
  const root = useRef<HTMLDivElement>(null)
  const open = useExperience((s) => s.menuOpen)
  const pending = useRef<string | null>(null)
  const first = useRef(true)
  const bend = useRef({ x: 0, y: 0.5 })
  const draw = useRef<() => void>(() => {})

  // Hilo: path vertical cuya curva apunta al ítem activo
  useEffect(() => {
    const el = root.current!
    const svg = el.querySelector<SVGSVGElement>('.menu__thread')!
    const path = svg.querySelector('path')!
    draw.current = () => {
      const h = svg.clientHeight || 1
      const y = bend.current.y * h
      const x = bend.current.x
      svg.setAttribute('viewBox', `0 0 100 ${h}`)
      path.setAttribute('d', `M10 0C10 ${y * 0.5} ${10 + x} ${y - 60} ${10 + x} ${y}S10 ${y + (h - y) * 0.5} 10 ${h}`)
    }
    draw.current()
    const ro = new ResizeObserver(() => draw.current())
    ro.observe(svg)
    return () => ro.disconnect()
  }, [])

  const pull = (target: HTMLElement | null) => {
    const list = root.current!.querySelector<HTMLElement>('.menu__list')!
    if (!target) {
      gsap.to(bend.current, { x: 0, duration: 1.2, ease: ease.thread, onUpdate: draw.current })
      return
    }
    const lr = list.getBoundingClientRect()
    const tr = target.getBoundingClientRect()
    gsap.to(bend.current, {
      x: 70,
      y: (tr.top + tr.height / 2 - lr.top) / lr.height,
      duration: 0.9,
      ease: ease.thread,
      onUpdate: draw.current,
    })
  }

  // Abrir / cerrar
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      if (first.current) {
        first.current = false
        gsap.set(root.current, { autoAlpha: 0 })
        return
      }
      setScrollLocked(open)

      if (open) {
        const split = new SplitText(q('.menu__word'), { type: 'chars', mask: 'chars' })
        const tl = gsap.timeline({ defaults: { ease: ease.out } })
        tl.set(root.current, { autoAlpha: 1 })
        if (reduced) {
          tl.set(q('.menu__curtain path'), { attr: { d: CURTAIN.full } })
        } else {
          tl.fromTo(q('.menu__c1'), { attr: { d: CURTAIN.hidden } }, { attr: { d: CURTAIN.mid }, duration: 0.35, ease: 'power2.in' }, 0)
            .to(q('.menu__c1'), { attr: { d: CURTAIN.full }, duration: 0.45, ease: 'power2.out' })
            .fromTo(q('.menu__c2'), { attr: { d: CURTAIN.hidden } }, { attr: { d: CURTAIN.mid }, duration: 0.35, ease: 'power2.in' }, 0.12)
            .to(q('.menu__c2'), { attr: { d: CURTAIN.full }, duration: 0.45, ease: 'power2.out' }, '>')
            .fromTo(q('.menu__thread path'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.1, ease: ease.pen }, 0.45)
            .from(split.chars, { yPercent: 110, duration: 0.8, stagger: 0.015 }, 0.5)
            .from(q('.menu__num, .menu__note, .menu__foot > *'), { opacity: 0, y: 12, duration: 0.6, stagger: 0.03 }, 0.7)
        }
        tl.add(() => root.current?.querySelector<HTMLElement>('.menu__link')?.focus({ preventScroll: true }))
        return () => split.revert()
      }

      // cerrar: la cortina se recoge hacia arriba
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(root.current, { autoAlpha: 0 })
          if (pending.current) {
            scrollToTarget(pending.current)
            pending.current = null
          } else {
            document.querySelector<HTMLElement>('.nav__menu')?.focus({ preventScroll: true })
          }
        },
      })
      if (reduced) return
      tl.to(q('.menu__body'), { opacity: 0, duration: 0.25 }, 0)
        .to(q('.menu__c2'), { attr: { d: 'M0 0H100V45Q50 -10 0 45Z' }, duration: 0.3, ease: 'power2.in' }, 0.05)
        .to(q('.menu__c2'), { attr: { d: CURTAIN.hidden }, duration: 0.3, ease: 'power2.out' })
        .to(q('.menu__c1'), { attr: { d: 'M0 0H100V45Q50 -10 0 45Z' }, duration: 0.3, ease: 'power2.in' }, 0.15)
        .to(q('.menu__c1'), { attr: { d: CURTAIN.hidden }, duration: 0.3, ease: 'power2.out' })
        .set(q('.menu__body'), { opacity: 1 })
    },
    { scope: root, dependencies: [open] },
  )

  // Escape cierra
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && experience.set({ menuOpen: false })
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div
      ref={root}
      id="menu"
      className="menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menú principal"
      data-theme="dark"
      inert={!open || undefined}
    >
      <svg className="menu__curtain" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="menu__c1" d={CURTAIN.hidden} />
        <path className="menu__c2" d={CURTAIN.hidden} />
      </svg>

      <nav className="menu__body" aria-label="Secciones">
        <svg className="menu__thread" preserveAspectRatio="none" aria-hidden="true">
          <path />
        </svg>
        <ol className="menu__list" onMouseLeave={() => pull(null)}>
          {copy.items.map((it, i) => {
            const inner = (
              <>
                <span className="menu__num condensed">{String(i + 1).padStart(2, '0')}</span>
                <span className={`menu__word titular${it.href ? '' : ' outline'}`}>{it.label}</span>
                <span className="menu__note label">{it.note}</span>
              </>
            )
            return (
              <li key={it.label} className="menu__item" onMouseEnter={(e) => pull(e.currentTarget)}>
                {it.href ? (
                  <a
                    className="menu__link"
                    href={it.href}
                    data-cursor="hover"
                    onFocus={(e) => pull(e.currentTarget.parentElement)}
                    onClick={(e) => {
                      e.preventDefault()
                      pending.current = it.href
                      experience.set({ menuOpen: false })
                    }}
                  >
                    {inner}
                  </a>
                ) : (
                  <span className="menu__link is-soon" aria-disabled="true">
                    {inner}
                  </span>
                )}
              </li>
            )
          })}
        </ol>
        <div className="menu__foot label">
          <a href={copy.contact.href} data-cursor="hover">
            {copy.contact.label}
          </a>
          <span>{brand.descriptor} · {brand.place}</span>
        </div>
      </nav>
    </div>
  )
}
