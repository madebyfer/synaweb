import { useState } from 'react'
import { SceneDirector } from './components/animations/SceneDirector'
import { Grain } from './components/graphics/Grain'
import { Nav } from './components/layout/Nav'
import { Cursor } from './components/ui/Cursor'
import { Intro } from './scenes/Intro'
import { Hero } from './scenes/Hero'
import { Manifiesto } from './scenes/Manifiesto'
import { Socias } from './scenes/Socias'
import { Servicios } from './scenes/Servicios'
import { Laboratorio } from './scenes/Laboratorio'
import { Sistema } from './scenes/Sistema'
import { Contacto } from './sections/Contacto'
import { useExperience } from './hooks/useExperience'
import { useLenis } from './hooks/useLenis'
import { useReducedMotion } from './hooks/useReducedMotion'

/**
 * Experiencia continua:
 * intro → hero (diorama 3D) → manifiesto (muro) → socias (cartas) → servicios (prisma 3D) → laboratorio (túnel 3D) → tu sistema → contacto.
 * Las escenas comparten un escenario de color fijo (SceneDirector) y un recurso gráfico común
 * (el trazo/hilo), para que se lean como un solo recorrido.
 */
export default function App() {
  const reduced = useReducedMotion()
  useLenis(!reduced)
  const [introMounted, setIntroMounted] = useState(true)
  const intro = useExperience((s) => s.phase === 'intro')
  const menuOpen = useExperience((s) => s.menuOpen)

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <SceneDirector />
      <Nav />
      <main id="contenido" inert={intro || menuOpen || undefined}>
        <Hero />
        <Manifiesto />
        <Socias />
        <Servicios />
        <Laboratorio />
        <Sistema />
        <Contacto />
      </main>
      <Grain />
      {introMounted && <Intro onDone={() => setIntroMounted(false)} />}
      <Cursor />
    </>
  )
}
