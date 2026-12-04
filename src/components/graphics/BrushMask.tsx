import { LOGO_BOX } from './SynaLogo'

/**
 * Pasadas de pincel que revelan el logo, en coordenadas del SVG original (1000×1000).
 * Siguen la diagonal del lettering (abajo-izquierda → arriba-derecha): S · y · n · a.
 * Es solo una máscara de ENTRADA: al terminar la animación se quita el atributo `mask`
 * y queda el logo original intacto (manual › 2: no deformar ni recortar).
 */
export const BRUSH_PASSES = ['M90 660L420 320', 'M300 720L580 390', 'M465 615L665 395', 'M625 605L880 380']

export function BrushMask({ id }: { id: string }) {
  return (
    <mask id={id} maskUnits="userSpaceOnUse" x={LOGO_BOX.x} y={LOGO_BOX.y} width={LOGO_BOX.w} height={LOGO_BOX.h}>
      <g className="brush" fill="none" stroke="#fff" strokeWidth="290" strokeLinecap="round">
        {BRUSH_PASSES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </mask>
  )
}
