import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../config/motion'
import { HandStroke } from '../components/graphics/HandStroke'
import { SynaAsset } from '../components/graphics/SynaAsset'
import { useExperience } from '../hooks/useExperience'
import { useFinePointer } from '../hooks/useFinePointer'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import { socias as copy } from '../config/content'
import './Socias.css'

/**
 * ESCENA 3 — Quiénes somos: «dos cartas».
 * Las dos socias como cartas (FotoSticker) que llegan desde lados opuestos con el scroll y quedan unidas
 * por un trazo a mano con un nudo en el centro: dos personas, una misma forma de mirar.
 * Cada carta se inclina en 3D hacia el cursor y se da vuelta al tocarla (rotateY 180°).
 *
 * Capas por carta (para no mezclar animaciones):
 *   .soc__enter (GSAP scroll) › .soc__rest (inclinación fija CSS) › .soc__tilt (GSAP cursor) › .soc__flip (CSS)
 *
 * CONTENIDO PROVISIONAL: sin nombres, biografías ni fotos inventadas (config/content.ts › socias).
 */
export function Socias() {
  const root = useRef<HTMLElement>(null)
  const ready = useExperience((s) => s.phase === 'ready')
  const fine = useFinePointer()
  const [flipped, setFlipped] = useState<Record<string, boolean>>({})

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      gsap.set(q('.soc__link path'), { drawSVG: '0%' })
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'center 55%', scrub: 0.8 },
      })
      tl.from(q('.soc__title > span'), { xPercent: (i: number) => (i ? 20 : -20), opacity: 0, stagger: 0.1 }, 0)
        .from(q('.soc__enter'), {
          x: (i: number) => (i ? '45vw' : '-45vw'),
          rotation: (i: number) => (i ? 32 : -32),
          y: '18vh',
          duration: 1,
        }, 0.05)
        .to(q('.soc__link path'), { drawSVG: '100%', ease: 'power2.inOut', duration: 0.6 }, 0.6)
        .from(q('.soc__knot'), { scale: 0, transformOrigin: '50% 50%', ease: 'back.out(3)', duration: 0.3 }, 1.05)
        .from(q('.soc__body, .soc__hint'), { y: 24, opacity: 0, stagger: 0.08, duration: 0.4 }, 0.9)
    },
    { scope: root, dependencies: [ready] },
  )

  // Inclinación 3D hacia el cursor (cada carta según su posición)
  useEffect(() => {
    if (!fine || prefersReducedMotion()) return
    const cards = Array.from(root.current!.querySelectorAll<HTMLElement>('.soc__tilt'))
    const setters = cards.map((c) => ({
      c,
      rx: gsap.quickTo(c, 'rotationX', { duration: 0.6, ease: 'power3' }),
      ry: gsap.quickTo(c, 'rotationY', { duration: 0.6, ease: 'power3' }),
    }))
    const move = (e: PointerEvent) => {
      setters.forEach(({ c, rx, ry }) => {
        const r = c.getBoundingClientRect()
        const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth
        const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight
        rx(gsap.utils.clamp(-14, 14, -dy * 30))
        ry(gsap.utils.clamp(-16, 16, dx * 34))
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [fine])

  return (
    <section ref={root} id="socias" className="soc" data-scene="socias" data-theme="sky" aria-labelledby="soc-title">
      <header className="soc__head">
        <p className="label">{copy.label}</p>
        <h2 id="soc-title" className="soc__title titular">
          <span>{copy.title.filled}</span> <span className="outline">{copy.title.outline}</span>
        </h2>
        <p className="soc__body">{copy.body}</p>
      </header>

      <div className="soc__stage">
        {/* trazo que une a las dos socias + nudo central */}
        <svg className="soc__link" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
          <path d="M120 170C260 60 380 280 500 160S760 40 880 150" />
        </svg>
        <span className="soc__knot" aria-hidden="true" />

        {copy.people.map((p, i) => {
          const isFlipped = !!flipped[p.id]
          return (
            <div key={p.id} className={`soc__enter soc__enter--${i}`}>
              <div className="soc__rest">
              <div className="soc__tilt">
                <button
                  type="button"
                  className={`soc__flip${isFlipped ? ' is-flipped' : ''}`}
                  aria-pressed={isFlipped}
                  aria-label={`Socia ${i + 1}: ${isFlipped ? 'ver foto' : 'ver datos'}`}
                  data-cursor={isFlipped ? 'Volver' : 'Girar'}
                  onClick={() => setFlipped((f) => ({ ...f, [p.id]: !f[p.id] }))}
                >
                  <span className="soc__face soc__face--front">
                    <SynaAsset id={p.asset} className="soc__photo" />
                    <span className="soc__tag condensed">Socia {String(i + 1).padStart(2, '0')}</span>
                  </span>
                  <span className="soc__face soc__face--back" data-theme="dark">
                    <span className="label">Socia {String(i + 1).padStart(2, '0')}</span>
                    <span className="soc__name titular">{p.name}</span>
                    <span className="soc__role condensed">{p.role}</span>
                    <span className="soc__note">{p.note}</span>
                    <HandStroke name="ola" className="soc__back-wave" />
                  </span>
                </button>
              </div>
              </div>
            </div>
          )
        })}
      </div>

      <p className="soc__hint label">{copy.flipHint}</p>
    </section>
  )
}
