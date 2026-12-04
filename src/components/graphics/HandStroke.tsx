import type { SVGProps } from 'react'
import { STROKES, type StrokeName } from './strokes'
import './HandStroke.css'

/** Trazo a mano (SVG de líneas abiertas). Color: var(--stroke-hand). Animable con DrawSVG sobre `path`. */
export function HandStroke({ name, className = '', ...rest }: { name: StrokeName } & SVGProps<SVGSVGElement>) {
  const s = STROKES[name]
  return (
    <svg viewBox={s.viewBox} preserveAspectRatio="none" aria-hidden="true" className={`hand ${className}`} {...rest}>
      {s.paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
