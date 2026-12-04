/**
 * Textos PROVISIONALES del prototipo (no son copy definitivo de marca).
 * Centralizados aquí para iterar el tono sin tocar componentes.
 *
 * Posicionamiento (v0.5): SYNA es primero una marca de MARKETING CREATIVO Y ESTRATÉGICO que conecta
 * creatividad, estrategia y tecnología. La IA es una capacidad relevante, nunca el único eje ni la primera
 * impresión. La diferenciación «no vendemos una plataforma» se comunica más adelante, no al inicio.
 *
 * Reglas (SYNA_marca.md): español de Chile con «tú»; párrafos ≤ ~45 caracteres por línea y sin justificar;
 * el descriptor «Strategic Marketing & AI Studio» AÚN NO está aprobado → no se usa en la web.
 */

/** Nombres de servicio — punto ÚNICO de cambio (SYNA Learn es exploratorio; antes «SYNA Habilitación») */
export const serviceNames = {
  learn: 'SYNA Learn',
  partner: 'SYNA Partner',
} as const

export const brand = {
  name: 'SYNA',
  place: 'Concepción, Chile',
  since: 'Desde 2025',
  /** Descriptor provisional mientras no se apruebe el definitivo */
  descriptor: 'Marketing creativo y estratégico',
  services: [serviceNames.learn, serviceNames.partner],
}

export const intro = {
  skip: 'Saltar intro',
  left: brand.descriptor,
  right: `${brand.place} · ${brand.since}`,
}

export const nav = {
  home: 'SYNA, volver al inicio',
  left: brand.place,
  open: 'Menú',
  close: 'Cerrar',
  items: [
    { label: 'Inicio', href: '#inicio', note: 'el diorama' },
    { label: 'Manifiesto', href: '#manifiesto', note: 'cómo pensamos' },
    { label: 'Quiénes somos', href: '#socias', note: 'dos socias' },
    { label: 'Servicios', href: '#servicios', note: `${serviceNames.learn} · ${serviceNames.partner}` },
    { label: 'Laboratorio', href: '#laboratorio', note: 'conceptos' },
    { label: 'Hablemos', href: '#contacto', note: 'escríbenos' },
  ],
  contact: { label: 'hola@syna.cl', href: 'mailto:hola@syna.cl' }, // TODO: email real
}

export const hero = {
  eyebrow: brand.descriptor,
  /** Titular en dos tiempos: primera línea rellena, segunda en contorno */
  title: { filled: 'Otra forma', outline: 'de hacer las cosas.' },
  body: {
    before: 'Unimos estrategia, creatividad y tecnología para construir ',
    highlight: 'marcas y negocios',
    after: ' preparados para evolucionar.',
  },
  cta: 'Descubre SYNA',
  /** Palabras gigantes del fondo del diorama (decorativas, tono sobre tono) */
  backdrop: ['Estrategia', 'Creatividad', 'Autonomía'],
  /** Texto circular del sello que gira */
  seal: 'Marketing creativo · Estrategia · Concepción, Chile · ',
}

export const manifiesto = {
  label: '(01) Manifiesto',
  /** «Lo establecido»: texto repetido en las baldosas del muro (decorativo) */
  wall: 'Así se ha hecho siempre',
  title: { filled: 'Nos gusta cuestionar', outline: 'lo establecido.' },
  /** palabra que se tacha a mano */
  strike: 'establecido',
  /** Frase destacada (la única de la escena) */
  accent: 'Y descubrir qué más es posible.',
  circle: 'posible',
  body: [
    'Somos SYNA, un estudio independiente de marketing creativo y estratégico. Conectamos ideas, personas y tecnología para construir soluciones que tengan sentido, personalidad y propósito.',
    'Creemos en compartir el conocimiento, experimentar sin miedo y transformar la manera en que las marcas trabajan y evolucionan.',
  ],
}

export const socias = {
  label: '(02) Quiénes somos',
  title: { filled: 'Somos dos.', outline: 'Una misma mirada.' },
  body: 'SYNA nace de dos socias que piensan distinto y deciden juntas. Pronto te las presentamos como corresponde.',
  /** NO inventar nombres ni biografías: placeholders explícitos hasta tener el contenido real */
  people: [
    { id: 'socia-1', name: 'Nombre pendiente', role: 'Rol pendiente', asset: 'socia-1' as const, note: 'Foto, nombre y bio por definir' },
    { id: 'socia-2', name: 'Nombre pendiente', role: 'Rol pendiente', asset: 'socia-2' as const, note: 'Foto, nombre y bio por definir' },
  ],
  flipHint: 'Toca la carta para darla vuelta',
}

export const sistema = {
  label: '(05) Tu sistema',
  title: { filled: 'Cada negocio', outline: 'teje su sistema' },
  instructions: {
    before: 'Arrastra las piezas y ',
    highlight: 'acércalas para unirlas',
    after: '. Si las separas demasiado, el hilo se suelta.',
  },
  keyboardHint: 'Con teclado: Tab para elegir una pieza, flechas para moverla.',
  nodes: [
    { id: 'estrategia', label: 'Estrategia' },
    { id: 'creatividad', label: 'Creatividad' },
    { id: 'diseno', label: 'Diseño' },
    { id: 'tecnologia', label: 'Tecnología e IA' },
    { id: 'datos', label: 'Datos' },
    { id: 'autonomia', label: 'Autonomía' },
  ],
  status: {
    loose: (n: number, total: number) => `${n} de ${total} piezas conectadas`,
    done: 'Sistema propio: funciona sin nosotras',
  },
  reset: 'Reordenar',
}

export const laboratorio = {
  label: '(04) Laboratorio',
  title: { filled: 'Laboratorio', outline: 'creativo' },
  note: 'Conceptos y experimentos para mostrar cómo pensamos y construimos. No son clientes ni resultados reales.',
  finale: 'Laboratorio',
}

export const contacto = {
  label: '(06) Hablemos',
  title: { filled: '¿Tienes', outline: 'una idea?' },
  body: 'Cuéntanos qué quieres construir, mejorar o transformar. La primera conversación es para entender tu marca, no para venderte una receta.',
  stickerCaption: 'Las socias de SYNA · foto pendiente',
  footer: `${brand.name} · ${brand.place} · ${brand.since}`,
  demoNote: 'Prototipo v0.5 · contenido demostrativo',
}
