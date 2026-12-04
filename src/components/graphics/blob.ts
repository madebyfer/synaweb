/**
 * Formas orgánicas procedurales (sistema gráfico SYNA, provisional).
 * Genera un contorno cerrado y suave a partir de una semilla; `t` permite "respirar".
 */
export function seeded(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface BlobSpec {
  points: number
  phases: number[]
  amps: number[]
}

export function makeBlobSpec(seed: number, points = 7, irregularity = 0.16): BlobSpec {
  const rnd = seeded(seed)
  return {
    points,
    phases: Array.from({ length: points }, () => rnd() * Math.PI * 2),
    amps: Array.from({ length: points }, () => (0.4 + rnd() * 0.6) * irregularity),
  }
}

/** Path SVG centrado en (cx, cy) con radio base r. */
export function blobPath(spec: BlobSpec, cx: number, cy: number, r: number, t = 0) {
  const pts: [number, number][] = []
  for (let i = 0; i < spec.points; i++) {
    const a = (i / spec.points) * Math.PI * 2
    const k = 1 + Math.sin(spec.phases[i] + t) * spec.amps[i]
    pts.push([cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k])
  }
  // Catmull-Rom cerrado → Bézier cúbicas
  const n = pts.length
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % n]
    const p3 = pts[(i + 2) % n]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return d + 'Z'
}
