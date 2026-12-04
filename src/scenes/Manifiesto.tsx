import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP, SplitText } from '../config/motion'
import { HandStroke } from '../components/graphics/HandStroke'
import type { StrokeName } from '../components/graphics/strokes'
import { useExperience } from '../hooks/useExperience'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import { manifiesto as copy } from '../config/content'
import './Manifiesto.css'

/**
 * ESCENA 2 — Manifiesto: «el muro de lo establecido».
 * Una cuadrícula uniforme de baldosas idénticas («Así se ha hecho siempre») tapa la escena.
 * Una sola baldosa ya está torcida y es azul: «¿Y si no?». Con el scroll, las baldosas caen en ola
 * desde esa grieta (rotateX en CSS 3D, como páginas que se dan vuelta) y descubren la filosofía de SYNA.
 * Debajo: titular en dos tiempos con «establecido» tachado a mano, frase destacada con «posible» rodeado,
 * y el texto del manifiesto. Un «?» gigante en contorno gira lentamente con el scroll.
 */

const COLS = 8
const ROWS = 5
const SEED_TILE = 19 // la baldosa que ya se atrevió (fila 2, columna 3)

function marked(text: string, word: string, stroke: StrokeName, cls: string): ReactNode {
  if (!text.includes(word)) return text
  const [before, after] = text.split(word)
  return (
    <>
      {before}
      <span className={`mfw__mark mfw__mark--${cls}`}>
        <span className="mfw__mark-word">{word}</span>
        <HandStroke name={stroke} />
      </span>
      {after}
    </>
  )
}

export function Manifiesto() {
  const root = useRef<HTMLElement>(null)
  const ready = useExperience((s) => s.phase === 'ready')

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      const title = new SplitText(q('.mfw__title > span'), { type: 'words', mask: 'words' })
      const body = new SplitText(q('.mfw__p'), { type: 'lines', mask: 'lines' })
      gsap.set(q('.mfw__mark path'), { drawSVG: '0%' })

      const mm = gsap.matchMedia()
      mm.add({ small: '(max-width: 899px)', large: '(min-width: 900px)' }, (ctx) => {
        const small = ctx.conditions?.small
        const cols = small ? 4 : COLS
        const rows = Math.ceil((COLS * ROWS) / cols)
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: small ? '+=200%' : '+=240%', pin: true, scrub: 0.8 },
        })
        // 1 · la grieta se abre un poco más
        tl.to(q('.mfw__tile--seed'), { rotationZ: -18, z: 60, duration: 0.25 }, 0)
          // 2 · el muro cae en ola desde la grieta
          .to(q('.mfw__tile'), {
            rotationX: -100,
            z: -200,
            y: '30%',
            ease: 'power2.in',
            duration: 0.55,
            stagger: { grid: [rows, cols], from: SEED_TILE, amount: 0.55 },
          }, 0.12)
          .set(q('.mfw__wall'), { visibility: 'hidden' }, 1.3)
          // 3 · la filosofía aparece debajo
          .from(q('.mfw__label > span'), { yPercent: 120, duration: 0.3 }, 0.55)
          .from(title.words, { yPercent: 110, stagger: 0.04, duration: 0.45 }, 0.6)
          .to(q('.mfw__mark--strike path'), { drawSVG: '100%', ease: 'power2.inOut', duration: 0.3 }, 1.05)
          .to(q('.mfw__mark--strike .mfw__mark-word'), { opacity: 0.5, duration: 0.2 }, 1.2)
          .fromTo(q('.mfw__accent'), { clipPath: 'inset(-30% 100% -30% 0%)' }, { clipPath: 'inset(-30% 0% -30% 0%)', ease: 'power2.inOut', duration: 0.45 }, 1.25)
          .to(q('.mfw__mark--circle path'), { drawSVG: '100%', ease: 'power2.inOut', duration: 0.35 }, 1.6)
          .from(body.lines, { yPercent: 110, stagger: 0.05, duration: 0.4 }, 1.55)
          .fromTo(q('.mfw__q'), { rotation: -40, scale: 0.6 }, { rotation: 12, scale: 1, ease: 'none', duration: 2.2 }, 0)
          .to({}, { duration: 0.3 })
      })
      return () => {
        mm.revert()
        title.revert()
        body.revert()
      }
    },
    { scope: root, dependencies: [ready] },
  )

  return (
    <section ref={root} id="manifiesto" className="mfw" data-scene="manifiesto" data-theme="dark" aria-labelledby="mfw-title">
      {/* Composición de fondo: el «?» gigante */}
      <span className="mfw__q titular outline" aria-hidden="true">
        ?
      </span>

      <div className="mfw__content">
        <p className="mfw__label label">
          <span>{copy.label}</span>
        </p>
        <h2 id="mfw-title" className="mfw__title titular">
          <span>{copy.title.filled}</span>{' '}
          <span className="outline">{marked(copy.title.outline, copy.strike, 'tachado', 'strike')}</span>
        </h2>
        <p className="mfw__accent accent">{marked(copy.accent, copy.circle, 'circulo', 'circle')}</p>
        <div className="mfw__body">
          {copy.body.map((t) => (
            <p key={t} className="mfw__p">
              {t}
            </p>
          ))}
        </div>
      </div>

      {/* El muro de lo establecido (decorativo) */}
      <div className="mfw__wall" aria-hidden="true">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <div key={i} className={`mfw__tile${i === SEED_TILE ? ' mfw__tile--seed' : ''}`}>
            <div className="mfw__face">
              {i === SEED_TILE ? (
                <span className="mfw__seed condensed">¿Y si no?</span>
              ) : (
                <>
                  <span className="mfw__box" />
                  <span className="mfw__wall-text condensed">{copy.wall}</span>
                  <span className="mfw__rule" />
                  <span className="mfw__rule mfw__rule--short" />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
