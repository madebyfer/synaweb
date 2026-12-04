import { useRef, type CSSProperties } from 'react'
import { gsap, useGSAP, ease, ScrollTrigger } from '../../config/motion'
import { SynaLogo } from '../graphics/SynaLogo'
import { Pill } from '../ui/Pill'
import { experience, useExperience } from '../../hooks/useExperience'
import { scrollToTarget } from '../../hooks/useLenis'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { scenes } from '../../config/scenes'
import { nav as copy } from '../../config/content'
import { Menu } from './Menu'
import './Nav.css'

/** Icono: dos hilos ondulados que se cruzan en una X al abrir el menú. */
const ICON = {
  closed: ['M2 5C10 1 22 9 30 5', 'M2 11C10 15 22 7 30 11'],
  open: ['M7 1C12 6 20 10 25 15', 'M7 15C12 10 20 6 25 1'],
}

/**
 * Navegación = el «encabezado fijo» de las piezas de SYNA (manual › 8):
 * una palabra a cada lado, el logo al centro y una línea fina debajo.
 * Blanco sobre azul/noche, negro sobre papel/cielo. Recibe el logo que vuela desde la intro.
 * Se esconde al bajar y reaparece al subir sobre el color de la escena activa.
 */
export function Nav() {
  const root = useRef<HTMLElement>(null)
  const tone = useExperience((s) => s.tone)
  const scene = useExperience((s) => s.scene)
  const phase = useExperience((s) => s.phase)
  const open = useExperience((s) => s.menuOpen)

  useGSAP(
    () => {
      if (phase !== 'ready') return
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ delay: reduced ? 0 : 0.95, defaults: { ease: ease.out } })
      tl.set(q('.nav__logo'), { opacity: 1 })
      if (!reduced) {
        tl.from(q('.nav__line'), { scaleX: 0, duration: 1, ease: ease.inOut }, 0)
          .from(q('.nav__side > *'), { yPercent: 140, duration: 0.7, stagger: 0.06 }, 0.1)
      }

      const el = root.current!
      const st = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const y = self.scroll()
          if (y < 80) {
            el.classList.remove('is-hidden', 'is-solid')
            return
          }
          if (self.direction === 1) el.classList.add('is-hidden')
          else {
            el.classList.add('is-solid')
            el.classList.remove('is-hidden')
          }
        },
      })
      return () => st.kill()
    },
    { scope: root, dependencies: [phase] },
  )

  useGSAP(
    () => {
      gsap.to(gsap.utils.selector(root)('.nav__icon path'), {
        attr: { d: (i: number) => (open ? ICON.open : ICON.closed)[i] },
        duration: prefersReducedMotion() ? 0 : 0.6,
        ease: ease.thread,
      })
    },
    { scope: root, dependencies: [open] },
  )

  return (
    <>
      <header
        ref={root}
        className={`nav${open ? ' is-open' : ''}`}
        data-tone={open ? 'light' : tone}
        data-phase={phase}
        style={{ '--nav-bg': scenes[scene].stage } as CSSProperties}
      >
        <div className="nav__bar">
          <p className="nav__side nav__side--left label">
            <span>{copy.left}</span>
          </p>

          <a
            href="#inicio"
            className="nav__home"
            aria-label={copy.home}
            inert={open || undefined}
            onClick={(e) => {
              e.preventDefault()
              scrollToTarget('#inicio')
            }}
          >
            <SynaLogo className="nav__logo" data-nav-logo="" />
          </a>

          <div className="nav__side nav__side--right">
            <Pill
              as="button"
              type="button"
              variant="contorno"
              className="nav__menu"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => experience.set({ menuOpen: !open })}
              data-cursor="hover"
            >
              <span className="nav__menu-label">{open ? copy.close : copy.open}</span>
              <svg className="nav__icon" viewBox="0 0 32 16" aria-hidden="true">
                <path d={ICON.closed[0]} />
                <path d={ICON.closed[1]} />
              </svg>
            </Pill>
          </div>
        </div>
        <span className="nav__line" aria-hidden="true" />
      </header>
      <Menu />
    </>
  )
}
