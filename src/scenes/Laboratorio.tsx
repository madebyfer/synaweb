import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap, useGSAP } from '../config/motion'
import { HandStroke } from '../components/graphics/HandStroke'
import type { StrokeName } from '../components/graphics/strokes'
import { SynaAsset } from '../components/graphics/SynaAsset'
import { seeded } from '../components/graphics/blob'
import { useExperience } from '../hooks/useExperience'
import { useFinePointer } from '../hooks/useFinePointer'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import { projects } from '../config/projects'
import { laboratorio as copy } from '../config/content'
import './Laboratorio.css'

/**
 * ESCENA 4 — Laboratorio: «el túnel».
 * Una galería en profundidad hecha solo con CSS 3D: las piezas están repartidas en el eje Z
 * y el scroll mueve la cámara (translateZ del mundo) a través de ellas. Cada pieza aparece
 * a lo lejos, se acerca a su lado del túnel y pasa junto a ti. Trazos a mano flotan a distintas
 * profundidades como referencias de velocidad. El ratón desplaza el punto de fuga (perspective-origin).
 * Fin del túnel: la palabra LABORATORIO en contorno, hacia la que vuelas.
 *
 * Contenido 100% demostrativo (config/projects.ts): conceptos, demos y experimentos.
 */

const DEBRIS: StrokeName[] = ['ola', 'rayitas', 'flecha', 'tachado', 'circulo', 'rayitas', 'ola', 'flecha', 'rayitas', 'ola']

export function Laboratorio() {
  const root = useRef<HTMLElement>(null)
  const ready = useExperience((s) => s.phase === 'ready')
  const fine = useFinePointer()
  const [active, setActive] = useState(0)
  const n = projects.length

  // Posiciones deterministas de los trazos flotantes
  const debris = useMemo(() => {
    const r = seeded(404)
    return DEBRIS.map((name, i) => ({
      name,
      x: (r() - 0.5) * 120, // vw
      y: (r() - 0.5) * 90, // vh
      z: i / DEBRIS.length, // fracción de la profundidad total
      rot: (r() - 0.5) * 90,
      s: 0.6 + r() * 0.9,
    }))
  }, [])

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      const world = q('.lab__world')[0] as HTMLElement
      const cards = q('.lab__card') as HTMLElement[]
      const bits = q('.lab__debris') as HTMLElement[]
      const finale = q('.lab__finale')[0] as HTMLElement

      const mm = gsap.matchMedia()
      mm.add({ small: '(max-width: 899px)', large: '(min-width: 900px)' }, (ctx) => {
        const small = ctx.conditions?.small
        const G = small ? 900 : 1150 // distancia entre piezas en Z
        const Z0 = small ? 500 : 650 // primera pieza
        const depth = Z0 + (n - 1) * G
        const travel = depth + (small ? 120 : 260) // la última pieza queda cerca, legible

        cards.forEach((c, i) => {
          const side = i % 2 === 0 ? 1 : -1 // la primera pieza a la derecha: el título ocupa la izquierda
          const x = small ? side * 16 : side * 23 // vw
          const y = small ? (i % 3) * 4 - 4 : ((i * 37) % 3) * 6 - 6 // vh
          gsap.set(c, {
            xPercent: -50,
            yPercent: -50,
            x: `${x}vw`,
            y: `${y}vh`,
            z: -(Z0 + i * G),
            rotationY: -side * (small ? 8 : 16),
          })
        })
        bits.forEach((b, i) => {
          const d = debris[i]
          gsap.set(b, { xPercent: -50, yPercent: -50, x: `${d.x}vw`, y: `${d.y}vh`, z: -(d.z * (depth + 2 * G)), rotation: d.rot, scale: d.s })
        })
        gsap.set(finale, { xPercent: -50, yPercent: -50, z: -(depth + G * 1.6) })

        const update = () => {
          const wz = gsap.getProperty(world, 'z') as number
          let best = 0
          let bestD = Infinity
          cards.forEach((c, i) => {
            const eff = -(Z0 + i * G) + wz // <0 delante (lejos), >0 detrás de la cámara
            const far = gsap.utils.clamp(0, 1, gsap.utils.mapRange(small ? -G * 2.2 : -G * 3.2, small ? -G * 1.3 : -G * 2, 0, 1, eff))
            const near = gsap.utils.clamp(0, 1, gsap.utils.mapRange(-80, 320, 1, 0, eff))
            c.style.opacity = String(far * near)
            c.style.visibility = far * near < 0.01 ? 'hidden' : 'visible'
            // el texto solo se lee en la pieza que se acerca (evita textos cruzados a lo lejos)
            c.style.setProperty('--cap', String(gsap.utils.clamp(0, 1, gsap.utils.mapRange(-G * 1.1, -G * 0.6, 0, 1, eff))))
            c.style.pointerEvents = eff > -G * 0.9 && eff < 200 ? 'auto' : 'none'
            const dist = Math.abs(eff + 260)
            if (dist < bestD) {
              bestD = dist
              best = i
            }
          })
          setActive(best)
        }

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: `+=${n * (small ? 70 : 85)}%`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
        tl.fromTo(world, { z: 0 }, { z: travel, duration: 1, onUpdate: update }, 0)
          .to(q('.lab__head'), { opacity: 0, y: -40, duration: 0.05 }, 0)
          .fromTo(finale, { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.82)
        update()
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [ready] },
  )

  // Punto de fuga que sigue al ratón
  useEffect(() => {
    if (!fine || prefersReducedMotion()) return
    const el = root.current!
    const vp = el.querySelector<HTMLElement>('.lab__viewport')!
    const o = { x: 50, y: 50 }
    const apply = () => (vp.style.perspectiveOrigin = `${o.x}% ${o.y}%`)
    const move = (e: PointerEvent) => {
      gsap.to(o, {
        x: 50 + (e.clientX / window.innerWidth - 0.5) * 30,
        y: 50 + (e.clientY / window.innerHeight - 0.5) * 24,
        duration: 1.2,
        ease: 'power3.out',
        overwrite: true,
        onUpdate: apply,
      })
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [fine])

  const current = projects[active]

  return (
    <section ref={root} id="laboratorio" className="lab" data-scene="laboratorio" data-theme="dark" aria-labelledby="lab-title">
      <header className="lab__head">
        <p className="label">{copy.label}</p>
        <h2 id="lab-title" className="lab__title titular">
          <span>{copy.title.filled}</span> <span className="outline">{copy.title.outline}</span>
        </h2>
        <p className="lab__note">{copy.note}</p>
      </header>

      <div className="lab__viewport">
        <div className="lab__world">
          {debris.map((d, i) => (
            <HandStroke key={i} name={d.name} className="lab__debris" />
          ))}

          {projects.map((p, i) => (
            <article key={p.id} className="lab__card" aria-label={`${p.kind} de ${p.discipline}: ${p.title}`}>
              <SynaAsset id={p.asset} className="lab__media" eager={i < 2} />
              <div className="lab__caption">
                <p className="lab__kind condensed">
                  <span>{String(i + 1).padStart(2, '0')}</span> {p.discipline}
                  <em className="lab__type">{p.kind}</em>
                </p>
                <h3 className="lab__name">{p.title}</h3>
                <p className="lab__summary">{p.summary}</p>
                <ul className="lab__tags">
                  {p.tags.map((t) => (
                    <li key={t} className="label">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          <p className="lab__finale titular outline" aria-hidden="true">
            {copy.finale}
          </p>
        </div>
      </div>

      <div className="lab__hud" aria-hidden="true">
        <span className="condensed lab__hud-n">
          {String(active + 1).padStart(2, '0')}
          <span className="lab__hud-total">/{String(n).padStart(2, '0')}</span>
        </span>
        <span className="lab__hud-bar">
          <span style={{ transform: `scaleX(${(active + 1) / n})` }} />
        </span>
        <span className="label lab__hud-t">
          {current.discipline} · {current.title}
        </span>
      </div>
    </section>
  )
}
