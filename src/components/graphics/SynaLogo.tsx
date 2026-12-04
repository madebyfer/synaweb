import type { CSSProperties, ReactNode, SVGProps } from 'react'
import raw from '../../../brand/logo/syna_negro_transparente.svg?raw'

/**
 * Logo SYNA — lettering a mano alzada (manual › 2).
 *
 * El trazado se lee TAL CUAL del archivo original `brand/logo/syna_negro_transparente.svg`
 * en tiempo de build: nunca se redibuja ni se escribe con una fuente.
 *
 * Reglas aplicadas:
 *  - Color solo blanco, negro o azul → prop `color` (o `var(--logo)`, que los temas limitan a esos tres).
 *  - Sin degradados, sombras, contornos, deformaciones, rotaciones ni recortes.
 *  - Espacio libre: el viewBox se ajusta al contorno del lettering + 48 u por lado
 *    (el mínimo del manual a 1000 px), así el margen escala siempre en proporción.
 */
const match = raw.match(/\sd="([^"]+)"/)
if (!match) throw new Error('SynaLogo: no se encontró el trazado en el SVG original')
export const LOGO_PATH = match[1]

/** Caja del lettering en el SVG original de 1000×1000 (medida con getBBox). */
const BBOX = { x: 107.1, y: 334.4, w: 759.7, h: 367.9 }
const CLEAR = 48
export const LOGO_BOX = {
  x: BBOX.x - CLEAR,
  y: BBOX.y - CLEAR,
  w: BBOX.w + CLEAR * 2,
  h: BBOX.h + CLEAR * 2,
}
export const LOGO_VIEWBOX = `${LOGO_BOX.x} ${LOGO_BOX.y} ${LOGO_BOX.w} ${LOGO_BOX.h}`
export const LOGO_RATIO = LOGO_BOX.w / LOGO_BOX.h

const COLORS = { azul: 'var(--syna-azul)', blanco: 'var(--syna-blanco)', negro: 'var(--syna-negro)' } as const
export type LogoColor = keyof typeof COLORS

interface Props extends Omit<SVGProps<SVGSVGElement>, 'color'> {
  /** Si se omite, usa var(--logo) del tema (siempre blanco, negro o azul). */
  color?: LogoColor
  /** Nombre accesible. Sin título, el logo es decorativo (aria-hidden). */
  title?: string
  /** id de una <mask> definida en `defs` (animaciones de entrada; el estado final no lleva máscara). */
  maskId?: string
  defs?: ReactNode
}

export function SynaLogo({ color, title, maskId, defs, style, ...rest }: Props) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      style={{ ...(color ? { '--logo': COLORS[color] } : null), ...style } as CSSProperties}
      {...rest}
    >
      {title && <title>{title}</title>}
      {defs && <defs>{defs}</defs>}
      <path className="logo__path" d={LOGO_PATH} fillRule="evenodd" fill="var(--logo)" mask={maskId ? `url(#${maskId})` : undefined} />
    </svg>
  )
}
