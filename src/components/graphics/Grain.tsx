import { useEffect, useRef } from 'react'
import './Grain.css'

/**
 * Textura de grano procedural (provisional hasta tener una textura de papel real, ver A-06).
 * Se genera una sola vez en un canvas de 160px y se usa como tile: coste de render ~0.
 */
export function Grain() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const size = 160
    const c = document.createElement('canvas')
    c.width = c.height = size
    const ctx = c.getContext('2d')
    if (!ctx || !ref.current) return
    const img = ctx.createImageData(size, size)
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 110 + Math.random() * 90
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v
      img.data[i + 3] = 255
    }
    ctx.putImageData(img, 0, 0)
    ref.current.style.backgroundImage = `url(${c.toDataURL('image/png')})`
  }, [])
  return <div ref={ref} className="grain" aria-hidden="true" />
}
