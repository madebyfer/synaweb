import { useEffect, useRef } from 'react'
import { gsap, useGSAP } from '../config/motion'
import { SynaLogo } from '../components/graphics/SynaLogo'
import { SynaAsset } from '../components/graphics/SynaAsset'
import { HandStroke } from '../components/graphics/HandStroke'
import { Pill } from '../components/ui/Pill'
import { Magnetic } from '../components/ui/Magnetic'
import { useExperience } from '../hooks/useExperience'
import { useFinePointer } from '../hooks/useFinePointer'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import { brand, contacto as copy, nav } from '../config/content'
import './Contacto.css'

/**
 * ESCENA 6 — Contacto (azul) + pie.
 * Titular en dos tiempos, pastilla «bloque» magnética (la única sombra dura de la escena)
 * y una FotoSticker (provisional) que entra girando con el scroll y se inclina en 3D hacia el cursor.
 */
export function Contacto() {
  const root = useRef<HTMLElement>(null)
  const ready = useExperience((s) => s.phase === 'ready')
  const fine = useFinePointer()

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'top 15%', scrub: 0.7 },
      })
      tl.from(q('.ct__title > span'), { xPercent: (i: number) => (i ? 30 : -30), opacity: 0, ease: 'power3.out' }, 0)
        .from(q('.ct__sticker'), { rotation: 28, yPercent: 40, scale: 0.7, ease: 'back.out(1.6)' }, 0.1)
        .fromTo(q('.ct__arrow path'), { drawSVG: '0%' }, { drawSVG: '100%', stagger: 0.1 }, 0.4)
      gsap.fromTo(q('.ct__wave path'), { drawSVG: '0%' }, {
        drawSVG: '100%',
        ease: 'none',
        scrollTrigger: { trigger: q('.ct__foot')[0], start: 'top bottom', end: 'bottom bottom', scrub: 0.5 },
      })
    },
    { scope: root, dependencies: [ready] },
  )

  // Sticker que se inclina en 3D hacia el cursor
  useEffect(() => {
    if (!fine || prefersReducedMotion()) return
    const el = root.current!.querySelector<HTMLElement>('.ct__sticker-tilt')!
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3' })
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      rx(((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * -24)
      ry(((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 24)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [fine])

  return (
    <section ref={root} id="contacto" className="ct" data-scene="contacto" data-theme="blue" aria-labelledby="ct-title">
      <div className="ct__main">
        <p className="label">{copy.label}</p>
        <h2 id="ct-title" className="ct__title titular">
          <span>{copy.title.filled}</span> <span className="outline">{copy.title.outline}</span>
        </h2>
        <p className="ct__body">{copy.body}</p>
        <div className="ct__actions">
          <Magnetic>
            <Pill as="a" href={nav.contact.href} variant="bloque" className="ct__mail" data-cursor="Escribir">
              {nav.contact.label}
            </Pill>
          </Magnetic>
          <span className="label ct__place">{brand.place}</span>
        </div>
        <HandStroke name="flecha" className="ct__arrow" />
      </div>

      <figure className="ct__sticker">
        <div className="ct__sticker-tilt">
          <SynaAsset id="contacto-socias" className="ct__photo" />
        </div>
        <figcaption className="label">{copy.stickerCaption}</figcaption>
      </figure>

      <footer className="ct__foot">
        <div className="ct__sign">
          <SynaLogo className="ct__logo" title="SYNA" />
          <HandStroke name="ola" className="ct__wave" />
        </div>
        <p className="label ct__legal">
          <span>{copy.footer}</span>
          <span>{copy.demoNote}</span>
        </p>
      </footer>
    </section>
  )
}
