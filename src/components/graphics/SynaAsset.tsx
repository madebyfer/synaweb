import { getAsset, type AssetId } from '../../config/assets'
import { Poster } from './Poster'
import './SynaAsset.css'

/** Rutas del registro ('/assets/…') → con la base de despliegue ('/' en local, '/synaweb/' en Pages). */
const withBase = (file: string) =>
  /^(https?:)?\/\//.test(file) ? file : import.meta.env.BASE_URL + file.replace(/^\//, '')

/**
 * Recurso visual reemplazable. Reserva siempre la misma caja (aspect-ratio del registro),
 * así al pasar de provisional a definitivo no cambian composición, animaciones ni layout (CLS 0).
 * - `ready: false` → póster procedural (Poster)
 * - `ready: true`  → <img> con el archivo de public/assets/…
 */
export function SynaAsset({ id, className = '', eager = false }: { id: AssetId; className?: string; eager?: boolean }) {
  const a = getAsset(id)
  return (
    <div className={`asset ${className}`} style={{ aspectRatio: a.aspect }} data-asset={a.id} data-ready={a.ready}>
      {a.ready ? (
        <img
          src={withBase(a.file)}
          alt={a.alt}
          width={a.size[0]}
          height={a.size[1]}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="asset__media"
        />
      ) : (
        <>
          <Poster {...a.placeholder} aspect={a.aspect} transparent={a.transparent} className="asset__media" />
          <span className="sr-only">{a.alt}</span>
        </>
      )}
    </div>
  )
}
