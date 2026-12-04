import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as RPointerEvent } from 'react'
import { gsap, useGSAP, SplitText } from '../config/motion'
import { HandStroke } from '../components/graphics/HandStroke'
import { Pill } from '../components/ui/Pill'
import { blobPath, makeBlobSpec, type BlobSpec } from '../components/graphics/blob'
import { useInViewRef } from '../hooks/useInView'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import { useExperience } from '../hooks/useExperience'
import { sistema as copy } from '../config/content'
import './Sistema.css'

/**
 * ESCENA 3 — «Tu sistema» (cielo: luz, construcción).
 * Composición interactiva: piezas orgánicas que el usuario arrastra y une con hilos.
 * Metáfora de la propuesta de SYNA: no te damos un sistema cerrado, te enseñamos a tejer el tuyo.
 * Los hilos se comban, vibran y se rompen si se estiran demasiado. Funciona con ratón, dedo y teclado.
 */

const START: Record<string, [number, number]> = {
  estrategia: [0.14, 0.3],
  creatividad: [0.27, 0.68],
  diseno: [0.52, 0.24],
  tecnologia: [0.83, 0.34],
  datos: [0.6, 0.74],
  autonomia: [0.9, 0.78],
}

interface Node {
  id: string
  el: HTMLButtonElement
  blob: SVGPathElement
  spec: BlobSpec
  x: number
  y: number
  hx: number
  hy: number
  tx: number
  ty: number
  drag: boolean
  phase: number
  degree: number
}

interface Link {
  a: Node
  b: Node
  mx: number
  my: number
  vx: number
  vy: number
  el: SVGPathElement
}

const SVGNS = 'http://www.w3.org/2000/svg'

export function Sistema() {
  const root = useRef<HTMLElement>(null)
  const ready = useExperience((s) => s.phase === 'ready')
  const stage = useRef<HTMLDivElement>(null)
  const linksLayer = useRef<SVGSVGElement>(null)
  const inView = useInViewRef(stage, '0px')
  const [connected, setConnected] = useState(0)
  const nodesRef = useRef<Node[]>([])
  const sizeRef = useRef({ w: 0, h: 0, r: 60 })
  const total = copy.nodes.length
  const done = connected === total

  /* ---------- Simulación ---------- */
  useEffect(() => {
    const st = stage.current!
    const svg = linksLayer.current!
    const reduced = prefersReducedMotion()
    const size = sizeRef.current
    size.w = 0 // (StrictMode monta dos veces: forzar posiciones iniciales)
    const links = new Map<string, Link>()

    const nodes: Node[] = copy.nodes.map((n, i) => {
      const el = st.querySelector<HTMLButtonElement>(`[data-node="${n.id}"]`)!
      return {
        id: n.id,
        el,
        blob: el.querySelector('path')!,
        spec: makeBlobSpec(i * 977 + 13),
        x: 0, y: 0, hx: 0, hy: 0, tx: 0, ty: 0,
        drag: false,
        phase: i * 1.7,
        degree: 0,
      }
    })
    nodesRef.current = nodes

    const measure = () => {
      const prev = { ...size }
      size.w = st.clientWidth
      size.h = st.clientHeight
      size.r = Math.max(46, Math.min(78, size.w * 0.055))
      st.style.setProperty('--node-r', `${size.r}px`)
      nodes.forEach((n) => {
        if (prev.w === 0) {
          const [nx, ny] = START[n.id]
          n.hx = n.x = n.tx = nx * size.w
          n.hy = n.y = n.ty = ny * size.h
        } else {
          n.hx = (n.hx / prev.w) * size.w
          n.hy = (n.hy / prev.h) * size.h
        }
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(st)

    const connectDist = () => size.r * 3.3
    const breakDist = () => size.r * 5.4

    const key = (a: Node, b: Node) => (a.id < b.id ? `${a.id}|${b.id}` : `${b.id}|${a.id}`)

    const pop = (x: number, y: number) => {
      const c = document.createElementNS(SVGNS, 'circle')
      c.setAttribute('cx', String(x))
      c.setAttribute('cy', String(y))
      c.setAttribute('r', '7')
      c.setAttribute('class', 'sys__knot')
      svg.appendChild(c)
      gsap.fromTo(c, { scale: 0, transformOrigin: '50% 50%' }, {
        scale: 1.6, opacity: 0, duration: 0.6, ease: 'power2.out', onComplete: () => c.remove(),
      })
    }

    const snap = (l: Link) => {
      const ghost = l.el
      ghost.classList.add('is-snapping')
      gsap.to(ghost, { drawSVG: '50% 50%', opacity: 0, duration: 0.35, ease: 'power3.in', onComplete: () => ghost.remove() })
    }

    // Componente conectado más grande (union-find)
    const largestComponent = () => {
      const parent = new Map(nodes.map((n) => [n.id, n.id]))
      const find = (x: string): string => (parent.get(x) === x ? x : find(parent.get(x)!))
      links.forEach((l) => parent.set(find(l.a.id), find(l.b.id)))
      const counts = new Map<string, number>()
      nodes.forEach((n) => counts.set(find(n.id), (counts.get(find(n.id)) ?? 0) + 1))
      const max = Math.max(...counts.values())
      return max === 1 ? 0 : max
    }

    let t = 0
    let frame = 0
    let lastCount = -1

    const tick = () => {
      if (!inView.current || size.w === 0) return
      t += 0.016
      frame++
      const { w, h, r } = size

      // 1 · posiciones
      for (const n of nodes) {
        if (n.drag) {
          n.x += (n.tx - n.x) * 0.4
          n.y += (n.ty - n.y) * 0.4
        } else {
          const fx = reduced ? 0 : Math.sin(t * 0.7 + n.phase) * r * 0.08
          const fy = reduced ? 0 : Math.cos(t * 0.55 + n.phase * 1.3) * r * 0.1
          n.x += (n.hx + fx - n.x) * 0.08
          n.y += (n.hy + fy - n.y) * 0.08
        }
      }

      // 2 · separación (las piezas no se pisan) + límites
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const d = Math.hypot(dx, dy) || 0.01
          const min = r * 1.9
          if (d < min) {
            const push = (min - d) * 0.5
            const ux = dx / d
            const uy = dy / d
            if (!a.drag) { a.hx -= ux * push; a.hy -= uy * push }
            if (!b.drag) { b.hx += ux * push; b.hy += uy * push }
          }
        }
      }
      for (const n of nodes) {
        n.hx = Math.min(w - r, Math.max(r, n.hx))
        n.hy = Math.min(h - r, Math.max(r, n.hy))
        n.el.style.transform = `translate3d(${(n.x - r).toFixed(1)}px, ${(n.y - r).toFixed(1)}px, 0)`
        if (!reduced && frame % 2 === 0) n.blob.setAttribute('d', blobPath(n.spec, 100, 100, 92, t * 0.9 + n.phase))
      }

      // 3 · hilos: crear / romper
      const C = connectDist()
      const B = breakDist()
      let changed = false
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const k = key(a, b)
          const d = Math.hypot(b.x - a.x, b.y - a.y)
          const l = links.get(k)
          if (l && d > B) {
            links.delete(k)
            snap(l)
            changed = true
          } else if (!l && d < C) {
            const el = document.createElementNS(SVGNS, 'path')
            el.setAttribute('class', 'sys__link')
            svg.insertBefore(el, svg.firstChild)
            const mx = (a.x + b.x) / 2
            const my = (a.y + b.y) / 2
            links.set(k, { a, b, mx, my: my - r * 0.6, vx: 0, vy: 0, el })
            if (lastCount !== -1) pop(mx, my)
            changed = true
          }
        }
      }

      // 4 · física de cada hilo (comba + vibración)
      links.forEach((l) => {
        const { a, b } = l
        const d = Math.hypot(b.x - a.x, b.y - a.y)
        const slack = Math.max(0, (B - d) / B)
        const tx = (a.x + b.x) / 2
        const ty = (a.y + b.y) / 2 + slack * d * 0.28
        if (reduced) {
          l.mx = tx
          l.my = ty
        } else {
          l.vx = (l.vx + (tx - l.mx) * 0.1) * 0.82
          l.vy = (l.vy + (ty - l.my) * 0.1) * 0.82
          l.mx += l.vx
          l.my += l.vy
        }
        // control de la cuadrática para que la curva pase por el punto medio simulado
        const cx = 2 * l.mx - (a.x + b.x) / 2
        const cy = 2 * l.my - (a.y + b.y) / 2
        l.el.setAttribute('d', `M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`)
        l.el.style.setProperty('--tension', (1 - slack).toFixed(2))
      })

      if (changed || lastCount === -1) {
        nodes.forEach((n) => (n.degree = 0))
        links.forEach((l) => { l.a.degree++; l.b.degree++ })
        nodes.forEach((n) => n.el.classList.toggle('is-linked', n.degree > 0))
        const count = largestComponent()
        if (count !== lastCount) {
          lastCount = count
          setConnected(count)
        }
      }
    }

    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      links.forEach((l) => l.el.remove())
    }
  }, [inView])

  /* ---------- Celebración al completar el sistema ---------- */
  useEffect(() => {
    if (!done || prefersReducedMotion()) return
    const els = nodesRef.current.map((n) => n.el.querySelector('.sys__node-shape path'))
    gsap.fromTo(els, { scale: 1, transformOrigin: '50% 50%' }, { scale: 1.14, duration: 0.35, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.06 })
  }, [done])

  /* ---------- Entrada con scroll (máscara diagonal + título) ---------- */
  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      const split = new SplitText(q('.sys__title-line'), { type: 'lines', mask: 'lines' })
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'top 10%', scrub: 0.8 },
      })
      tl.from(split.lines, { yPercent: 110, stagger: 0.15, ease: 'power3.out' }, 0)
        .from(q('.sys__label, .sys__intro > p'), { y: 30, opacity: 0, stagger: 0.1 }, 0.1)
        .fromTo(q('.sys__arrow path'), { drawSVG: '0%' }, { drawSVG: '100%', stagger: 0.2, ease: 'power2.inOut' }, 0.35)
        .fromTo(q('.sys__stage'), { clipPath: 'polygon(0 30%, 100% 0, 100% 100%, 0 100%)' }, { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', ease: 'none' }, 0)
        .from(q('.sys__node-shape path, .sys__node-label'), { scale: 0, transformOrigin: '50% 50%', stagger: { each: 0.08, from: 'random' }, ease: 'back.out(2)' }, 0.3)
      return () => split.revert()
    },
    { scope: root, dependencies: [ready] },
  )

  /* ---------- Interacción ---------- */
  const find = (id: string) => nodesRef.current.find((n) => n.id === id)

  const onPointerDown = (e: RPointerEvent<HTMLButtonElement>) => {
    const n = find(e.currentTarget.dataset.node!)
    if (!n) return
    const btn = e.currentTarget
    btn.setPointerCapture(e.pointerId)
    const r = stage.current!.getBoundingClientRect()
    const offX = e.clientX - r.left - n.x
    const offY = e.clientY - r.top - n.y
    n.drag = true
    n.tx = n.x
    n.ty = n.y
    const move = (ev: PointerEvent) => {
      const { w, h, r: nr } = sizeRef.current
      n.tx = Math.min(w - nr * 0.5, Math.max(nr * 0.5, ev.clientX - r.left - offX))
      n.ty = Math.min(h - nr * 0.5, Math.max(nr * 0.5, ev.clientY - r.top - offY))
    }
    const up = () => {
      n.drag = false
      n.hx = n.tx
      n.hy = n.ty
      btn.classList.remove('is-dragging')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
    btn.classList.add('is-dragging')
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const dirs: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
    }
    const d = dirs[e.key]
    const n = find(e.currentTarget.dataset.node!)
    if (!d || !n) return
    e.preventDefault()
    const step = sizeRef.current.r * (e.shiftKey ? 1.2 : 0.5)
    n.hx += d[0] * step
    n.hy += d[1] * step
  }

  const scatter = () => {
    const { w, h } = sizeRef.current
    nodesRef.current.forEach((n) => {
      const [nx, ny] = START[n.id]
      gsap.to(n, { hx: nx * w, hy: ny * h, duration: 0.9, ease: 'power3.inOut' })
    })
  }

  return (
    <section ref={root} id="sistema" className={`sys${done ? ' is-complete' : ''}`} data-scene="sistema" data-theme="sky" aria-labelledby="sys-title">
      <header className="sys__head">
        <p className="sys__label label">{copy.label}</p>
        <h2 id="sys-title" className="sys__title titular">
          <span className="sys__title-line">{copy.title.filled}</span>{' '}
          <span className="sys__title-line outline">{copy.title.outline}</span>
        </h2>
        <div className="sys__intro">
          <p>
            {copy.instructions.before}
            <mark className="resaltado">{copy.instructions.highlight}</mark>
            {copy.instructions.after}
          </p>
          <p className="label sys__kbd">{copy.keyboardHint}</p>
          <HandStroke name="flecha" className="sys__arrow" />
        </div>
      </header>

      <div ref={stage} className="sys__stage" role="group" aria-label="Composición interactiva: piezas de tu sistema">
        <svg ref={linksLayer} className="sys__links" aria-hidden="true" />
        {copy.nodes.map((n) => (
          <button
            key={n.id}
            type="button"
            className="sys__node"
            data-node={n.id}
            data-cursor="Arrastrar"
            aria-describedby="sys-status"
            onPointerDown={onPointerDown}
            onKeyDown={onKeyDown}
          >
            <svg className="sys__node-shape" viewBox="0 0 200 200" aria-hidden="true">
              <path d={blobPath(makeBlobSpec(copy.nodes.indexOf(n) * 977 + 13), 100, 100, 92)} />
            </svg>
            <span className="sys__node-label condensed">{n.label}</span>
          </button>
        ))}

        <div className="sys__hud">
          <Pill as="p" variant={done ? 'azul' : 'blanco'} id="sys-status" className="sys__status" aria-live="polite">
            <span className="sys__dot" aria-hidden="true" />
            {done ? copy.status.done : copy.status.loose(connected, total)}
          </Pill>
          {/* La única sombra dura de la escena (manual › 6: shadow-bloque, una por pieza) */}
          <Pill as="button" type="button" variant="bloque" onClick={scatter} data-cursor="hover">
            {copy.reset}
          </Pill>
        </div>
      </div>
    </section>
  )
}
