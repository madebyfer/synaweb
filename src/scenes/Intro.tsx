import { useEffect, useRef } from 'react'
import { gsap, useGSAP, ease } from '../config/motion'
import { SynaLogo } from '../components/graphics/SynaLogo'
import { BrushMask } from '../components/graphics/BrushMask'
import { HandStroke } from '../components/graphics/HandStroke'
import { Pill } from '../components/ui/Pill'
import { experience } from '../hooks/useExperience'
import { setScrollLocked } from '../hooks/useLenis'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import { intro as copy } from '../config/content'
import './Intro.css'

/**
 * ESCENA 0 — Introducción (papel).
 * Narrativa: el logo se pinta delante de ti, a pinceladas, como fue hecho (a mano alzada).
 * Un doble subrayado lo firma. Después el azul SYNA florece desde el logo y lo convierte en escenario;
 * el logo, ya en blanco, vuela hasta la navegación y se queda contigo todo el recorrido.
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    setScrollLocked(true)
    document.body.classList.add('is-intro')
    return () => document.body.classList.remove('is-intro')
  }, [])

  useGSAP(
    () => {
      const el = root.current!
      const q = gsap.utils.selector(root)
      const finish = () => {
        setScrollLocked(false)
        document.body.classList.remove('is-intro')
        onDone()
      }

      if (prefersReducedMotion()) {
        el.querySelector('.logo__path')?.removeAttribute('mask')
        experience.set({ phase: 'ready' })
        gsap.to(el, { autoAlpha: 0, duration: 0.4, delay: 0.6, onComplete: finish })
        return
      }

      const logo = el.querySelector<SVGSVGElement>('.intro__logo')!
      const logoPath = el.querySelector<SVGPathElement>('.logo__path')!
      const counter = el.querySelector<HTMLElement>('.intro__count')!
      const count = { v: 0 }

      const center = () => {
        const r = logo.getBoundingClientRect()
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
      }
      let flightCache: { x: number; y: number; s: number } | null = null
      const flight = () => {
        if (flightCache) return flightCache
        const target = document.querySelector('[data-nav-logo]')
        const from = logo.getBoundingClientRect()
        if (!target) return (flightCache = { x: 0, y: -window.innerHeight, s: 0.2 })
        const to = target.getBoundingClientRect()
        return (flightCache = {
          x: to.left + to.width / 2 - (from.left + from.width / 2),
          y: to.top + to.height / 2 - (from.top + from.height / 2),
          s: to.width / from.width,
        })
      }

      gsap.set(q('.brush path'), { drawSVG: '0% 0%' })
      gsap.set(q('.intro__underline path'), { drawSVG: '0% 0%' })
      gsap.set(q('.intro__bloom'), { scale: 0 })

      const tl = gsap.timeline({ paused: true, defaults: { ease: ease.out } })
      tlRef.current = tl

      tl.to(count, {
        v: 100,
        duration: 2.4,
        ease: 'power1.inOut',
        onUpdate: () => (counter.textContent = String(Math.round(count.v)).padStart(3, '0')),
      }, 0)
        .from(q('.intro__meta > *'), { yPercent: 120, duration: 0.8, stagger: 0.08 }, 0.1)
        // Pinceladas: S · y · n · a
        .to(q('.brush path'), { drawSVG: '0% 100%', duration: 0.42, ease: ease.pen, stagger: 0.3 }, 0.35)
        .add(() => logoPath.removeAttribute('mask'), 1.75) // estado final: logo original sin máscara
        // La firma: doble subrayado
        .to(q('.intro__underline path'), { drawSVG: '0% 100%', duration: 0.5, ease: ease.pen, stagger: 0.15 }, 1.8)
        .addLabel('exit', 2.9)
        // Salida: el azul florece desde el logo
        .to(q('.intro__meta > *'), { yPercent: -120, duration: 0.5, stagger: 0.04, ease: ease.inOut }, 'exit')
        .to(q('.intro__underline path'), { drawSVG: '100% 100%', duration: 0.45, ease: ease.inOut }, 'exit')
        .set(q('.intro__bloom'), { left: () => center().x, top: () => center().y }, 'exit')
        .to(q('.intro__bloom'), { scale: 1, duration: 1.1, ease: ease.inOut }, 'exit+=0.1')
        // cambio NÍTIDO de color (azul → blanco) cuando el azul ya cubre el logo: sin tonos intermedios
        .set(logo, { '--logo': 'var(--syna-blanco)' }, 'exit+=0.45')
        .addLabel('flight', 'exit+=1.15')
        .add(() => experience.set({ phase: 'ready' }), 'flight')
        .to(logo, { x: () => flight().x, y: () => flight().y, scale: () => flight().s, duration: 0.95, ease: ease.inOut }, 'flight')
        .set(el, { backgroundColor: 'transparent' }, 'flight')
        .to(q('.intro__bloom'), { opacity: 0, duration: 0.6, ease: 'none' }, 'flight+=0.1')
        .to(logo, { autoAlpha: 0, duration: 0.15 }, 'flight+=0.95')
        .add(finish)

      // Espera a las tipografías (máx. 1.2 s) antes de arrancar
      let started = false
      const start = () => {
        if (started) return
        started = true
        tl.play()
      }
      document.fonts.ready.then(start)
      const fallback = window.setTimeout(start, 1200)
      return () => window.clearTimeout(fallback)
    },
    { scope: root },
  )

  const skip = () => {
    const tl = tlRef.current
    if (!tl) return
    root.current?.querySelector('.logo__path')?.removeAttribute('mask')
    if (tl.time() < tl.labels.exit) tl.seek('exit')
    tl.timeScale(2.2).play()
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && skip()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div ref={root} className="intro" data-theme="paper" role="region" aria-label="Introducción animada">
      <div className="intro__top">
        <p className="intro__count condensed" aria-hidden="true">
          000
        </p>
        <Pill as="button" type="button" variant="contorno" className="intro__skip" onClick={skip} data-cursor="hover">
          {copy.skip}
          <span aria-hidden="true">↘</span>
        </Pill>
      </div>

      <div className="intro__bloom" aria-hidden="true" />

      <div className="intro__center">
        <SynaLogo
          className="intro__logo"
          color="azul"
          title="SYNA"
          maskId="intro-brush"
          defs={<BrushMask id="intro-brush" />}
        />
        <HandStroke name="dobleSubrayado" className="intro__underline" />
      </div>

      <div className="intro__meta label" aria-hidden="true">
        <span>{copy.left}</span>
        <span>{copy.right}</span>
      </div>
    </div>
  )
}
