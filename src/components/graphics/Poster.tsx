import { memo, type ReactNode } from 'react'
import { seeded } from './blob'
import type { PosterKind, PosterTone } from '../../config/assets'
import './Poster.css'

/**
 * Póster procedural: recurso PROVISIONAL con intención estética (no un rectángulo gris).
 * Siete composiciones, todas con la paleta SYNA y deterministas por semilla.
 * Se sustituye automáticamente por el archivo real vía <SynaAsset> (config/assets.ts).
 */

const TONES: Record<PosterTone, { bg: string; ink: string; accent: string }> = {
  azul: { bg: 'var(--syna-azul)', ink: 'var(--syna-blanco)', accent: 'var(--syna-noche)' },
  noche: { bg: 'var(--syna-noche)', ink: 'var(--syna-blanco)', accent: 'var(--syna-azul)' },
  papel: { bg: 'var(--syna-papel)', ink: 'var(--syna-noche)', accent: 'var(--syna-azul)' },
  cielo: { bg: 'var(--syna-cielo)', ink: 'var(--syna-noche)', accent: 'var(--syna-azul)' },
  blanco: { bg: 'var(--syna-blanco)', ink: 'var(--syna-azul)', accent: 'var(--syna-noche)' },
}

interface Props {
  kind: PosterKind
  tone: PosterTone
  seed: number
  /** "4 / 5", "1 / 1"… */
  aspect: string
  glyph?: string
  transparent?: boolean
  className?: string
}

type Draw = (r: () => number, W: number, H: number, c: (typeof TONES)[PosterTone], glyph?: string) => ReactNode

/** Pincelada: trazo grueso + «cerdas» discontinuas en los bordes (eco del logo a pincel) */
function brush(x1: number, y1: number, x2: number, y2: number, w: number, color: string, r: () => number, key: string) {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy)
  const nx = -dy / len
  const ny = dx / len
  const bend = (r() - 0.5) * len * 0.18
  const mx = (x1 + x2) / 2 + nx * bend
  const my = (y1 + y2) / 2 + ny * bend
  const line = (o: number) =>
    `M${x1 + nx * o} ${y1 + ny * o}Q${mx + nx * o} ${my + ny * o} ${x2 + nx * o * 0.4} ${y2 + ny * o * 0.4}`
  return (
    <g key={key} stroke={color} fill="none" strokeLinecap="round">
      <path d={line(0)} strokeWidth={w} />
      {[-0.62, -0.5, 0.5, 0.6].map((k, i) => (
        <path key={i} d={line(k * w)} strokeWidth={w * 0.09} strokeDasharray={`${8 + r() * 40} ${4 + r() * 14}`} />
      ))}
    </g>
  )
}

const draw: Record<PosterKind, Draw> = {
  pinceladas: (r, W, H, c) => (
    <>
      {Array.from({ length: 5 }, (_, i) => {
        const y = H * (0.18 + i * 0.17) + (r() - 0.5) * 30
        return brush(W * (0.05 + r() * 0.1), y + 60, W * (0.7 + r() * 0.25), y - 70, 26 + r() * 30, i === 2 ? c.accent : c.ink, r, `b${i}`)
      })}
    </>
  ),
  dueto: (r, W, H, c) => (
    <>
      {brush(W * 0.08, H * 0.82, W * 0.9, H * 0.22, W * 0.16, c.ink, r, 'a')}
      {brush(W * 0.14, H * 0.3, W * 0.84, H * 0.78, W * 0.11, c.accent, r, 'b')}
      <circle cx={W * 0.5} cy={H * 0.52} r={W * 0.045} fill={c.bg} stroke={c.ink} strokeWidth={3} />
    </>
  ),
  reticula: (r, W, H, c) => {
    const cols = 5
    const rows = 6
    const cw = (W * 0.8) / cols
    const ch = (H * 0.8) / rows
    const hot = Math.floor(r() * cols * rows)
    return Array.from({ length: cols * rows }, (_, i) => {
      const x = W * 0.1 + (i % cols) * cw + cw / 2
      const y = H * 0.1 + Math.floor(i / cols) * ch + ch / 2
      const t = r()
      const s = Math.min(cw, ch) * (0.3 + r() * 0.35)
      const fill = i === hot ? c.accent : t > 0.62 ? c.ink : 'none'
      return (
        <rect
          key={i}
          x={x - s / 2}
          y={y - s / 2}
          width={s}
          height={s}
          fill={fill}
          stroke={c.ink}
          strokeWidth={2}
          transform={t < 0.25 ? `rotate(45 ${x} ${y})` : undefined}
        />
      )
    })
  },
  ondas: (r, W, H, c) => {
    const amp = 10 + r() * 24
    const freq = 2 + r() * 2.5
    const hot = 3 + Math.floor(r() * 6)
    return Array.from({ length: 14 }, (_, i) => {
      const y0 = H * 0.1 + i * ((H * 0.8) / 13)
      let d = ''
      for (let x = 0; x <= W; x += 10) {
        const y = y0 + Math.sin((x / W) * Math.PI * freq + i * 0.45) * amp * (0.4 + Math.sin(i * 0.5) ** 2)
        d += `${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`
      }
      return <path key={i} d={d} fill="none" stroke={i === hot ? c.accent : c.ink} strokeWidth={i === hot ? 7 : 2.5} strokeLinecap="round" />
    })
  },
  tipografico: (r, W, H, c, glyph = 'S') => (
    <>
      <text x={W * 0.5 + 14} y={H * 0.72 + 14} textAnchor="middle" fontSize={W * 0.95} className="poster__glyph" fill="none" stroke={c.accent} strokeWidth={3}>
        {glyph}
      </text>
      <text x={W * 0.5} y={H * 0.72} textAnchor="middle" fontSize={W * 0.95} className="poster__glyph" fill={c.ink}>
        {glyph}
      </text>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${W * 0.08 + i * 18} ${H * (0.16 + r() * 0.05) + i * 16}l${14} ${-24}`} stroke={c.accent} strokeWidth={5} strokeLinecap="round" />
      ))}
    </>
  ),
  nudos: (r, W, H, c) => {
    const pts = Array.from({ length: 6 }, (_, i) => [W * (0.15 + r() * 0.7), H * (0.12 + (i / 5) * 0.76)] as const)
    return (
      <>
        {pts.slice(1).map(([x, y], i) => {
          const [px, py] = pts[i]
          const mx = (x + px) / 2 + (r() - 0.5) * 60
          const my = (y + py) / 2 + 30
          return <path key={i} d={`M${px} ${py}Q${mx} ${my} ${x} ${y}`} fill="none" stroke={c.ink} strokeWidth={3} />
        })}
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={W * (0.04 + r() * 0.05)} fill={i === 3 ? c.accent : c.bg} stroke={c.ink} strokeWidth={3} />
        ))}
      </>
    )
  },
  /** Afiche experimental: titular en dos tiempos + sticker circular + trazo */
  afiche: (r, W, H, c, glyph = '!') => (
    <>
      <text x={W * 0.08} y={H * 0.3} fontSize={W * 0.2} className="poster__glyph" fill={c.ink}>
        OTRA
      </text>
      <text x={W * 0.08} y={H * 0.48} fontSize={W * 0.2} className="poster__glyph" fill="none" stroke={c.ink} strokeWidth={2}>
        IDEA
      </text>
      <circle cx={W * 0.72} cy={H * 0.7} r={W * 0.17} fill={c.accent} />
      <text x={W * 0.72} y={H * 0.7 + W * 0.09} textAnchor="middle" fontSize={W * 0.26} className="poster__glyph" fill={c.bg}>
        {glyph}
      </text>
      {brush(W * 0.06, H * 0.92, W * 0.5, H * 0.8, 12, c.ink, r, 'u')}
      <rect x={W * 0.08} y={H * 0.56} width={W * 0.38} height={H * 0.035} fill={c.ink} />
    </>
  ),
  /** Tramado de imprenta: puntos de tamaño variable (semitono) + barras de datos */
  tramado: (r, W, H, c) => {
    const step = 16
    const cx = W * (0.3 + r() * 0.4)
    const cy = H * (0.3 + r() * 0.3)
    const dots: ReactNode[] = []
    for (let y = step; y < H * 0.62; y += step) {
      for (let x = step; x < W; x += step) {
        const d = Math.hypot(x - cx, y - cy)
        const rad = Math.max(0, 6.5 - d / 38)
        if (rad > 0.6) dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r={rad} fill={c.ink} />)
      }
    }
    const bars = Array.from({ length: 7 }, (_, i) => {
      const h = H * (0.08 + r() * 0.22)
      return <rect key={`b${i}`} x={W * 0.1 + i * W * 0.115} y={H * 0.95 - h} width={W * 0.07} height={h} fill={i === 4 ? c.accent : c.ink} />
    })
    return (
      <>
        {dots}
        {bars}
      </>
    )
  },
  /** Collage editorial: recortes rectangulares girados, cinta adhesiva y trazos */
  collage: (r, W, H, c) => (
    <>
      {[0, 1, 2, 3].map((i) => {
        const w = W * (0.35 + r() * 0.25)
        const h = H * (0.18 + r() * 0.2)
        const x = W * (0.05 + r() * 0.45)
        const y = H * (0.06 + i * 0.22)
        const fill = i === 1 ? c.accent : i === 2 ? c.ink : 'none'
        return (
          <g key={i} transform={`rotate(${(r() - 0.5) * 16} ${x + w / 2} ${y + h / 2})`}>
            <rect x={x} y={y} width={w} height={h} fill={fill} stroke={c.ink} strokeWidth={2.5} />
            <rect x={x + w * 0.35} y={y - 8} width={w * 0.3} height={16} fill={c.bg} stroke={c.ink} strokeWidth={1.5} />
          </g>
        )
      })}
      {brush(W * 0.15, H * 0.92, W * 0.9, H * 0.72, 10, c.accent, r, 'c')}
    </>
  ),
  /** Símbolo propio: construcción geométrica tipo marca (círculo, corte, punto) con guías */
  simbolo: (r, W, H, c) => {
    const cx = W / 2
    const cy = H * 0.45
    const R = W * 0.28
    const cut = r() * 40 + 20
    return (
      <>
        <circle cx={cx} cy={cy} r={R * 1.45} fill="none" stroke={c.ink} strokeWidth={1} strokeDasharray="4 6" />
        <line x1={cx - R * 1.7} y1={cy} x2={cx + R * 1.7} y2={cy} stroke={c.ink} strokeWidth={1} strokeDasharray="4 6" />
        <line x1={cx} y1={cy - R * 1.7} x2={cx} y2={cy + R * 1.7} stroke={c.ink} strokeWidth={1} strokeDasharray="4 6" />
        <path
          d={`M${cx - R} ${cy}A${R} ${R} 0 1 1 ${cx + R * Math.cos(cut / 57)} ${cy + R * Math.sin(cut / 57)}`}
          fill="none"
          stroke={c.ink}
          strokeWidth={R * 0.36}
          strokeLinecap="round"
        />
        <circle cx={cx + R * 0.15} cy={cy + R * 0.1} r={R * 0.2} fill={c.accent} />
        <rect x={W * 0.18} y={H * 0.84} width={W * 0.64} height={H * 0.02} fill={c.ink} />
        <rect x={W * 0.3} y={H * 0.88} width={W * 0.4} height={H * 0.012} fill={c.ink} />
      </>
    )
  },
  orbitas: (r, W, H, c) => {
    const cx = W * 0.5
    const cy = H * 0.5
    return (
      <>
        {Array.from({ length: 7 }, (_, i) => {
          const rx = W * (0.12 + i * 0.06)
          const ry = rx * (0.35 + r() * 0.25)
          const rot = -25 + r() * 10
          const a = r() * Math.PI * 2
          const dx = Math.cos(a) * rx
          const dy = Math.sin(a) * ry
          return (
            <g key={i} transform={`rotate(${rot} ${cx} ${cy})`}>
              <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={c.ink} strokeWidth={i === 4 ? 5 : 1.8} />
              <circle cx={cx + dx} cy={cy + dy} r={i === 4 ? 9 : 5} fill={i === 4 ? c.accent : c.ink} />
            </g>
          )
        })}
      </>
    )
  },
}

export const Poster = memo(function Poster({ kind, tone, seed, aspect, glyph, transparent, className = '' }: Props) {
  const [aw, ah] = aspect.split('/').map((n) => parseFloat(n))
  const W = 400
  const H = Math.round((400 * ah) / aw)
  const c = TONES[tone]
  const r = seeded(seed)
  return (
    <svg
      className={`poster ${className}`}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      data-provisional="true"
    >
      {!transparent && <rect width={W} height={H} fill={c.bg} />}
      <g className="poster__art">{draw[kind](r, W, H, c, glyph)}</g>
    </svg>
  )
})
