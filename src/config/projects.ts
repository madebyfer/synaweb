import type { AssetId } from './assets'

/**
 * Laboratorio creativo SYNA — CONTENIDO DEMOSTRATIVO.
 * Ninguno es un cliente real ni un resultado comercial: son conceptos y experimentos para visualizar
 * la experiencia y la amplitud de disciplinas (no solo IA). Sustituir por proyectos reales cuando existan
 * (mantener la forma de los datos; la imagen se cambia en config/assets.ts).
 */
export type ProjectKind = 'Concepto' | 'Demo' | 'Experimento' | 'Sistema'

export interface Project {
  id: string
  kind: ProjectKind
  /** Disciplina principal (se muestra como etiqueta destacada) */
  discipline: string
  title: string
  summary: string
  tags: string[]
  asset: AssetId
}

export const projects: Project[] = [
  {
    id: 'branding',
    kind: 'Concepto',
    discipline: 'Branding',
    title: 'Una marca que se explica sola',
    summary: 'Símbolo, voz y sistema visual para una marca imaginaria que quiere sonar a persona.',
    tags: ['Identidad', 'Estrategia'],
    asset: 'lab-branding',
  },
  {
    id: 'direccion',
    kind: 'Experimento',
    discipline: 'Dirección artística',
    title: 'El moodboard que cobra vida',
    summary: 'Recortes, fotografía y tipografía para encontrar el tono antes de producir una sola pieza.',
    tags: ['Arte', 'Collage'],
    asset: 'lab-direccion',
  },
  {
    id: 'campana',
    kind: 'Concepto',
    discipline: 'Marketing digital',
    title: 'Campaña en dos tiempos',
    summary: 'Una idea, muchos formatos: afiches, posts y piezas que se reconocen sin ver el logo.',
    tags: ['Campaña', 'Redes'],
    asset: 'lab-campana',
  },
  {
    id: 'inmersiva',
    kind: 'Experimento',
    discipline: 'Experiencia web',
    title: 'Una web que se recorre',
    summary: 'Diseño web donde la animación cuenta la propuesta en lugar de decorarla.',
    tags: ['Motion', 'CSS 3D'],
    asset: 'lab-inmersiva',
  },
  {
    id: 'desarrollo',
    kind: 'Sistema',
    discipline: 'Desarrollo digital',
    title: 'Piezas que encajan',
    summary: 'Un sistema de componentes para que la marca crezca sin perder coherencia.',
    tags: ['Front-end', 'Sistema de diseño'],
    asset: 'lab-desarrollo',
  },
  {
    id: 'ecommerce',
    kind: 'Concepto',
    discipline: 'E-commerce',
    title: 'Tienda con personalidad',
    summary: 'Fichas, empaque y compra pensados como parte de la misma historia de marca.',
    tags: ['Tienda online', 'Producto'],
    asset: 'lab-ecommerce',
  },
  {
    id: 'ia',
    kind: 'Experimento',
    discipline: 'IA aplicada',
    title: 'Un asistente con tu voz',
    summary: 'Un asistente que conoce el manual de marca y redacta; una persona revisa y decide.',
    tags: ['IA', 'Contenido'],
    asset: 'lab-ia',
  },
  {
    id: 'automatizacion',
    kind: 'Demo',
    discipline: 'Automatización',
    title: 'Lo repetitivo, en piloto automático',
    summary: 'Mensajes, reservas y reportes que se ordenan solos para liberar tiempo creativo.',
    tags: ['Procesos', 'Flujos'],
    asset: 'lab-automatizacion',
  },
  {
    id: 'datos',
    kind: 'Concepto',
    discipline: 'Análisis de datos',
    title: 'Datos que se leen fácil',
    summary: 'Métricas de la semana en lenguaje simple, listas para decidir qué cambiar.',
    tags: ['Métricas', 'Visualización'],
    asset: 'lab-datos',
  },
]
