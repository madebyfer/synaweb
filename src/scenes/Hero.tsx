import { useEffect, useRef } from 'react'
import { gsap, useGSAP, ease, SplitText, ScrollTrigger } from '../config/motion'
import { SynaLogo } from '../components/graphics/SynaLogo'
import { BrushMask } from '../components/graphics/BrushMask'
import { HandStroke } from '../components/graphics/HandStroke'
import { SynaAsset } from '../components/graphics/SynaAsset'
import { Pill } from '../components/ui/Pill'
import { Magnetic } from '../components/ui/Magnetic'
import { scrollToTarget } from '../hooks/useLenis'
import { useExperience } from '../hooks/useExperience'
import { useFinePointer } from '../hooks/useFinePointer'
import { useInViewRef } from '../hooks/useInView'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import { hero as copy } from '../config/content'
import './Hero.css'

/**
 * ESCENA 1 — Hero: «el diorama».
 * Una pieza de SYNA construida como un teatrito de papel en CSS 3D: capas a distintas profundidades
 * (palabras gigantes tono sobre tono · stickers y trazos · logo · titular · sello) dentro de un
 * escenario con perspectiva. El ratón inclina el diorama y revela la profundidad (en táctil se mece solo).
 * Al hacer scroll las capas se separan y la cámara atraviesa el diorama hacia la escena siguiente.
 *
 * Regla de marca: el LOGO nunca se deforma. Su capa se contrarrota en cada frame para quedar
 * siempre paralela a la pantalla: participa del parallax (se desplaza) pero no se inclina.
 */

/** Profundidad de cada capa (px). La escala compensa la perspectiva: en reposo, todo mide lo diseñado. */
const LAYERS = { back: -480, mid: -200, logo: 0, front: 150, top: 280 } as const
/** Escala que anula el aumento por perspectiva (P se lee del CSS: 1200 escritorio, 900 móvil) */
const comp = (z: number, P: number) => (P - z) / P

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const ready = useExperience((s) => s.phase === 'ready')
  const fine = useFinePointer()
  const inView = useInViewRef(root)

  /* ---------- Colocación de capas + estado inicial del logo ---------- */
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      if (prefersReducedMotion()) {
        root.current?.querySelector('.hero__logo .logo__path')?.removeAttribute('mask')
        return
      }
      gsap.set(q('.brush path'), { drawSVG: '0% 0%' })
      const place = () => {
        const P = parseFloat(getComputedStyle(q('.dio')[0]).perspective) || 1200
        ;(Object.keys(LAYERS) as (keyof typeof LAYERS)[]).forEach((k) => {
          gsap.set(q(`.dio__layer--${k}`), { z: LAYERS[k], scale: comp(LAYERS[k], P) })
        })
      }
      place()
      const mq = window.matchMedia('(max-width: 899px)')
      mq.addEventListener('change', place)
      return () => mq.removeEventListener('change', place)
    },
    { scope: root },
  )

  /* ---------- Inclinación: ratón (fino) o balanceo (táctil) + contrarrotación del logo ---------- */
  useEffect(() => {
    if (prefersReducedMotion()) return
    const el = root.current!
    const lean = el.querySelector<HTMLElement>('.dio__lean')!
    const logoFix = el.querySelector<HTMLElement>('.dio__logo-fix')!
    let sway: gsap.core.Tween | null = null
    let onMove: ((e: PointerEvent) => void) | null = null

    if (fine) {
      const rx = gsap.quickTo(lean, 'rotationX', { duration: 1, ease: 'power3' })
      const ry = gsap.quickTo(lean, 'rotationY', { duration: 1, ease: 'power3' })
      onMove = (e: PointerEvent) => {
        rx((e.clientY / window.innerHeight - 0.5) * -12)
        ry((e.clientX / window.innerWidth - 0.5) * 18)
      }
      el.addEventListener('pointermove', onMove)
    } else {
      gsap.set(lean, { rotationY: -3, rotationX: 1.5 })
      sway = gsap.to(lean, { rotationY: 3, rotationX: -1.5, duration: 4.5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    }

    // El logo anula la rotación del diorama → siempre de frente (sin deformación)
    const fix = () => {
      if (!inView.current) return
      gsap.set(logoFix, {
        rotationX: -(gsap.getProperty(lean, 'rotationX') as number),
        rotationY: -(gsap.getProperty(lean, 'rotationY') as number),
      })
    }
    gsap.ticker.add(fix)
    return () => {
      gsap.ticker.remove(fix)
      sway?.kill()
      if (onMove) el.removeEventListener('pointermove', onMove)
    }
  }, [fine, inView])

  /* ---------- Entrada (cuando termina la intro): las capas llegan desde el fondo ---------- */
  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      const title = new SplitText(q('.hero__line'), { type: 'words', mask: 'words' })
      const logoPath = root.current!.querySelector('.hero__logo .logo__path')!

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      // Solo transformaciones en las capas de texto (sin opacidad → no se re-registra el LCP)
      tl.from(q('.dio__layer--back'), { z: LAYERS.back - 900, duration: 2 }, 0)
        .from(q('.dio__sticker'), { z: -700, rotation: (i: number) => [-30, 24, -18][i] ?? 0, opacity: 0, duration: 1.6, stagger: 0.12 }, 0.15)
        .to(q('.brush path'), { drawSVG: '0% 100%', duration: 0.42, ease: ease.pen, stagger: 0.2 }, 0.2)
        .add(() => logoPath.removeAttribute('mask'), 1.3)
        .from(q('.dio__mid .hand path'), { drawSVG: '0%', duration: 0.9, ease: ease.pen, stagger: 0.1 }, 0.6)
        .from(q('.dio__layer--front'), { z: LAYERS.front - 500, duration: 1.6 }, 0.25)
        .from(q('.hero__eyebrow > span'), { yPercent: 110, duration: 0.9, ease: ease.out }, 0.35)
        .from(title.words, { yPercent: 110, duration: 1, stagger: 0.05, ease: ease.out }, 0.45)
        .from(q('.hero__body'), { y: 28, duration: 1.1, ease: ease.out }, 0.6)
        .from(q('.dio__layer--top'), { z: LAYERS.top - 700, rotation: 40, opacity: 0, duration: 1.4 }, 0.7)

      return () => title.revert()
    },
    { scope: root, dependencies: [ready] },
  )

  /* ---------- Salida con scroll: la cámara atraviesa el diorama ---------- */
  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()
      mm.add({ small: '(max-width: 899px)', large: '(min-width: 900px)' }, (ctx) => {
        const small = ctx.conditions?.small
        const tl = gsap.timeline({
          defaults: { ease: 'power2.in' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: small ? '+=90%' : '+=130%', pin: true, scrub: 0.7 },
        })
        tl.to(q('.dio__layer--top'), { z: LAYERS.top + 1100, opacity: 0, duration: 0.45 }, 0)
          .to(q('.dio__layer--front'), { z: LAYERS.front + 1000, opacity: 0, duration: 0.55 }, 0.05)
          .to(q('.dio__sticker'), {
            x: (i: number) => (i === 1 ? '45vw' : i === 0 ? '-45vw' : '30vw'),
            y: (i: number) => (i === 2 ? '30vh' : '-12vh'),
            rotation: (i: number) => [-40, 35, 25][i] ?? 0,
            z: 400,
            duration: 0.8,
          }, 0.05)
          .to(q('.dio__mid .hand'), { opacity: 0, duration: 0.4 }, 0.1)
          // el logo se acerca de frente (escala uniforme por perspectiva) hasta salir de cuadro.
          // Sin fundido: un logo semitransparente sobre azul se vería celeste (color no permitido).
          .to(q('.dio__layer--logo'), { z: 1080, duration: 1, ease: 'power3.in' }, 0.2)
          .set(q('.dio__layer--logo'), { visibility: 'hidden' }, 1.2)
          .to(q('.dio__layer--back'), { z: LAYERS.back - 1400, opacity: 0, duration: 0.9, ease: 'power1.in' }, 0.3)
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [ready] },
  )

  useEffect(() => {
    if (ready) ScrollTrigger.refresh()
  }, [ready])

  return (
    <section ref={root} id="inicio" className="hero" data-scene="hero" data-theme="blue" aria-labelledby="hero-title">
      <div className="dio">
        <div className="dio__lean">
          {/* Capa 1 · fondo: palabras gigantes en contorno, tono sobre tono */}
          <div className="dio__layer dio__layer--back" aria-hidden="true">
            {copy.backdrop.map((w) => (
              <span key={w} className="dio__word titular outline">
                {w}
              </span>
            ))}
          </div>

          {/* Capa 2 · collage: stickers reemplazables + trazos a mano */}
          <div className="dio__layer dio__layer--mid dio__mid">
            <figure className="dio__sticker dio__sticker--a">
              <div className="dio__paper">
                <SynaAsset id="hero-sticker-a" eager />
              </div>
            </figure>
            <figure className="dio__sticker dio__sticker--b">
              <div className="dio__paper">
                <SynaAsset id="hero-sticker-b" eager />
              </div>
            </figure>
            <figure className="dio__sticker dio__sticker--c">
              <div className="dio__paper">
                <SynaAsset id="hero-sticker-c" eager />
              </div>
            </figure>
            <HandStroke name="rayitas" className="dio__hand dio__hand--rayitas" />
            <HandStroke name="circulo" className="dio__hand dio__hand--circulo" />
            <HandStroke name="ola" className="dio__hand dio__hand--ola" />
          </div>

          {/* Capa 3 · logo (contrarrotado: siempre de frente) */}
          <div className="dio__layer dio__layer--logo">
            <div className="dio__logo-fix">
              <SynaLogo className="hero__logo" maskId="hero-brush" defs={<BrushMask id="hero-brush" />} title="SYNA" />
            </div>
          </div>

          {/* Capa 4 · titular en dos tiempos */}
          <div className="dio__layer dio__layer--front">
            <div className="hero__copy">
              <p className="hero__eyebrow label">
                <span>{copy.eyebrow}</span>
              </p>
              <h1 id="hero-title" className="hero__title titular">
                <span className="sr-only">SYNA — </span>
                <span className="hero__line">{copy.title.filled}</span>{' '}
                <span className="hero__line outline">{copy.title.outline}</span>
              </h1>
              <p className="hero__body">
                {copy.body.before}
                <mark className="resaltado">{copy.body.highlight}</mark>
                {copy.body.after}
              </p>
            </div>
          </div>

          {/* Capa 5 · sello que gira + pastilla */}
          <div className="dio__layer dio__layer--top">
            <div className="dio__seal" aria-hidden="true">
              <svg viewBox="0 0 200 200" className="dio__seal-ring">
                <defs>
                  <path id="seal-circle" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" />
                </defs>
                <circle cx="100" cy="100" r="96" className="dio__seal-bg" />
                <text className="dio__seal-text">
                  <textPath href="#seal-circle" textLength="462" lengthAdjust="spacing">
                    {copy.seal}
                  </textPath>
                </text>
              </svg>
              {/* el logo NO gira: solo el anillo de texto */}
              <SynaLogo className="dio__seal-logo" color="azul" />
            </div>
            <Magnetic>
              <Pill
                as="a"
                href="#manifiesto"
                variant="blanco"
                className="hero__cta"
                data-cursor="hover"
                onClick={(e: React.MouseEvent) => {
                  e.preventDefault()
                  scrollToTarget('#manifiesto')
                }}
              >
                {copy.cta}
                <span className="hero__hint-arrow" aria-hidden="true">
                  ↓
                </span>
              </Pill>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  )
}
