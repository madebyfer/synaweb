import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../config/motion'
import { scenes, type SceneId } from '../../config/scenes'
import { experience, useExperience } from '../../hooks/useExperience'
import './SceneDirector.css'

/**
 * Director de escenas: un escenario de color fijo detrás de todo el contenido.
 * Cada <section data-scene="…"> declara su escena; al entrar, el escenario
 * cambia de color con el scroll (scrub) y el tono de tinta se comunica a nav y cursor.
 * Así las transiciones cromáticas forman parte de la narrativa en vez de cortes entre secciones.
 */
export function SceneDirector() {
  const stage = useRef<HTMLDivElement>(null)
  const ready = useExperience((s) => s.phase === 'ready')

  useEffect(() => {
    if (!ready) return
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'))
    ScrollTrigger.sort()
    const triggers: ScrollTrigger[] = []
    let prev = scenes.hero.stage
    gsap.set(stage.current, { backgroundColor: prev })

    sections.forEach((section) => {
      const scene = scenes[section.dataset.scene as SceneId]
      if (!scene) return
      if (scene.stage !== prev) {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: section, start: 'top 85%', end: 'top 25%', scrub: true },
        })
        const stops = scene.via ? [scene.via, scene.stage] : [scene.stage]
        tl.fromTo(stage.current, { backgroundColor: prev }, { backgroundColor: stops[0], immediateRender: false })
        if (stops[1]) tl.to(stage.current, { backgroundColor: stops[1] })
        triggers.push(tl.scrollTrigger!)
      }
      triggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: 'top 48px',
          end: 'bottom 48px',
          onToggle: (self) => self.isActive && experience.set({ tone: scene.tone, scene: scene.id }),
        }),
      )
      prev = scene.stage
    })
    experience.set({ tone: scenes.hero.tone, scene: 'hero' })
    ScrollTrigger.refresh()
    return () => triggers.forEach((t) => t.kill())
  }, [ready])

  return <div ref={stage} className="stage" aria-hidden="true" />
}
