import type { AssetId } from './assets'
import { serviceNames } from './content'

/**
 * Servicios — CONTENIDO PROVISIONAL (la propuesta comercial aún se está definiendo).
 * Dos formas de trabajar: aprender a construir tus propias soluciones (Learn) o construirlas con SYNA (Partner).
 * La IA y la automatización tienen presencia, junto a marketing, creatividad, estrategia, diseño y desarrollo.
 * Los nombres se cambian en config/content.ts › serviceNames.
 */
export const servicesIntro = {
  label: '(03) Servicios',
  title: { filled: 'Dos formas', outline: 'de trabajar' },
  body: 'Aprende a construir tus propias soluciones o constrúyelas con nosotras. En las dos: estrategia, creatividad, diseño y tecnología.',
  note: 'Propuesta en desarrollo',
}

export interface ServiceFace {
  id: 'learn' | 'partner'
  name: string
  title: { filled: string; outline: string }
  body: string
  asset: AssetId
  kind: 'pasos' | 'checklist'
  items: { title: string; text?: string }[]
}

export const services: ServiceFace[] = [
  {
    id: 'learn',
    name: serviceNames.learn,
    title: { filled: 'Aprende', outline: 'haciendo' },
    body: 'Formación práctica para personas y equipos que quieren ganar autonomía.',
    asset: 'svc-learn',
    kind: 'pasos',
    items: [
      { title: 'Marca y estrategia', text: 'Pensar antes de producir.' },
      { title: 'Contenido y diseño', text: 'Crear con criterio propio.' },
      { title: 'IA y automatización', text: 'Herramientas que ya existen.' },
    ],
  },
  {
    id: 'partner',
    name: serviceNames.partner,
    title: { filled: 'Lo construimos', outline: 'contigo' },
    body: 'Estrategia, creatividad e implementación para marcas que quieren avanzar.',
    asset: 'svc-partner',
    kind: 'checklist',
    items: [
      { title: 'Estrategia de marca y marketing' },
      { title: 'Branding y dirección de arte' },
      { title: 'Diseño y desarrollo web' },
      { title: 'Contenido y redes sociales' },
      { title: 'Automatización e IA aplicada' },
    ],
  },
]

export const servicesChoice = {
  title: { filled: '¿Cuál', outline: 'te sirve?' },
  body: 'Si no lo tienes claro, es justo lo que conversamos en la primera reunión.',
  cta: 'Hablemos',
}
