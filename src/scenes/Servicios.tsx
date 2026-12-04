import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../config/motion'
import { HandStroke } from '../components/graphics/HandStroke'
import { SynaAsset } from '../components/graphics/SynaAsset'
import { Pill } from '../components/ui/Pill'
import { useExperience } from '../hooks/useExperience'
import { useFinePointer } from '../hooks/useFinePointer'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import { scrollToTarget } from '../hooks/useLenis'
import { services, servicesChoice, servicesIntro } from '../config/services'
import './Servicios.css'

/**
 * ESCENA 3 — Servicios: «el prisma».
 * Un prisma de cuatro caras construido con CSS 3D (perspective + preserve-3d + rotateY/translateZ).
 * El scroll lo gira cara a cara (blanco → azul → noche → cielo): las transiciones cromáticas
 * suceden DENTRO del objeto, no en el fondo. Entre caras el prisma «respira» (se aleja y vuelve),
 * y con el ratón se inclina levemente. Snap a cada cara para que siempre se lea una completa.
 */
const FACES = 4
/** Momento del timeline en que cada cara queda de frente (entrada 0–0.5, un giro por unidad) */
const FACE_TIMES = Array.from({ length: FACES }, (_, k) => 0.5 + k)

export function Servicios() {
  const root = useRef<HTMLElement>(null)
  const ready = useExperience((s) => s.phase === 'ready')
  const fine = useFinePointer()
  const [face, setFace] = useState(0)

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      const body = q('.prism__body')[0] as HTMLElement
      const half = () => body.offsetWidth / 2

      const mm = gsap.matchMedia()
      mm.add({ small: '(max-width: 899px)', large: '(min-width: 900px)' }, (ctx) => {
        const small = ctx.conditions?.small
        gsap.set(body, { z: () => -half(), rotationY: 0 })
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: small ? '+=260%' : '+=320%',
            pin: true,
            scrub: 0.9,
            // snap exacto a cada cara: la cara k queda de frente en el tiempo 0.5 + k del timeline
            snap: {
              snapTo: (v: number) => gsap.utils.snap(FACE_TIMES.map((t) => t / tl.duration()), v),
              duration: { min: 0.25, max: 0.7 },
              ease: 'power2.inOut',
              delay: 0.08,
              inertia: false, // siempre a la cara más cercana (sin proyectar la velocidad del scroll)
            },
            invalidateOnRefresh: true,
            onUpdate: (self) =>
              setFace(gsap.utils.clamp(0, FACES - 1, Math.round(self.progress * tl.duration() - 0.5))),
          },
        })
        // Entrada del prisma: llega girando desde el canto
        tl.from(q('.prism__tilt'), { rotationX: 18, yPercent: 14, scale: 0.8, duration: 0.5, ease: 'power2.out' }, 0)
        for (let i = 1; i < FACES; i++) {
          const at = 0.5 + (i - 1)
          tl.to(body, { rotationY: -90 * i, duration: 1, ease: 'power2.inOut' }, at)
            // respiración: el prisma se aleja a mitad de giro y vuelve
            .to(body, { z: () => -half() * 1.55, duration: 0.5, ease: 'power1.out' }, at)
            .to(body, { z: () => -half(), duration: 0.5, ease: 'power1.in' }, at + 0.5)
        }
        tl.to({}, { duration: 0.3 }) // respiro final
        // Trazos de cada cara se dibujan al llegar
        tl.fromTo(q('.prism__face--0 .hand path'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.3 }, 0.2)
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [ready] },
  )

  // Inclinación hacia el cursor (sobre un contenedor distinto del que gira)
  useEffect(() => {
    if (!fine || prefersReducedMotion()) return
    const el = root.current!
    const tilt = el.querySelector<HTMLElement>('.prism__lean')!
    const rx = gsap.quickTo(tilt, 'rotationX', { duration: 0.8, ease: 'power3' })
    const ry = gsap.quickTo(tilt, 'rotationY', { duration: 0.8, ease: 'power3' })
    const move = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      rx(-ny * 7)
      ry(nx * 9)
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [fine])

  const labels = ['Servicios', services[0].name, services[1].name, '¿Cuál te sirve?']

  return (
    <section ref={root} id="servicios" className="svc" data-scene="servicios" data-theme="paper" aria-labelledby="svc-title">
      <div className="svc__meta">
        <p className="label">{servicesIntro.label}</p>
        <p className="svc__counter condensed" aria-hidden="true">
          <span>{String(face + 1).padStart(2, '0')}</span>
          <span className="svc__counter-total">/{String(FACES).padStart(2, '0')}</span>
          <span className="svc__counter-label">{labels[face]}</span>
        </p>
      </div>

      <div className="prism">
        <div className="prism__lean">
          <div className="prism__tilt">
            <div className="prism__body">
              {/* Cara 0 — introducción (blanco) */}
              <article className="prism__face prism__face--0" data-theme="paper">
                <div className="face__main">
                  <h2 id="svc-title" className="face__title titular">
                    <span>{servicesIntro.title.filled}</span> <span className="outline">{servicesIntro.title.outline}</span>
                  </h2>
                  <p className="face__body">{servicesIntro.body}</p>
                  <Pill variant="contorno">{servicesIntro.note}</Pill>
                </div>
                <div className="face__aside face__aside--split">
                  {services.map((s) => (
                    <span key={s.id} className="face__name titular">
                      {s.name}
                    </span>
                  ))}
                  <HandStroke name="rayitas" className="face__rayitas" />
                </div>
              </article>

              {services.map((s, i) => (
                <article key={s.id} className={`prism__face prism__face--${i + 1}`} data-theme={i === 0 ? 'blue' : 'dark'}>
                  <div className="face__main">
                    <p className="label">{s.name}</p>
                    <h3 className="face__title titular">
                      <span>{s.title.filled}</span> <span className="outline">{s.title.outline}</span>
                    </h3>
                    <p className="face__body">{s.body}</p>
                    {s.kind === 'pasos' ? (
                      <ol className="face__steps">
                        {s.items.map((it, n) => (
                          <li key={it.title} className="step">
                            <span className="step__n condensed">{String(n + 1).padStart(2, '0')}</span>
                            <span className="step__t condensed">{it.title}</span>
                            <span className="step__x">{it.text}</span>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <ul className="face__check">
                        {s.items.map((it) => (
                          <li key={it.title}>
                            <svg viewBox="0 0 24 24" aria-hidden="true" className="check">
                              <rect x="2" y="2" width="20" height="20" />
                              <path d="M6 12.5l4 4.5 8-11" />
                            </svg>
                            {it.title}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="face__aside">
                    <SynaAsset id={s.asset} className="face__emblem" />
                  </div>
                </article>
              ))}

              {/* Cara 3 — elección (cielo) */}
              <article className="prism__face prism__face--3" data-theme="sky">
                <div className="face__main">
                  <h3 className="face__title titular">
                    <span>{servicesChoice.title.filled}</span> <span className="outline">{servicesChoice.title.outline}</span>
                  </h3>
                  <p className="face__body">{servicesChoice.body}</p>
                  <div className="face__ctas">
                    {services.map((s) => (
                      <Pill key={s.id} as="span" variant="contorno">
                        {s.name}
                      </Pill>
                    ))}
                  </div>
                  <Pill
                    as="a"
                    href="#contacto"
                    variant="azul"
                    data-cursor="hover"
                    onClick={(e: React.MouseEvent) => {
                      e.preventDefault()
                      scrollToTarget('#contacto')
                    }}
                  >
                    {servicesChoice.cta} →
                  </Pill>
                </div>
                <div className="face__aside">
                  <HandStroke name="circulo" className="face__circle" />
                  <span className="face__q titular" aria-hidden="true">
                    ?
                  </span>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
