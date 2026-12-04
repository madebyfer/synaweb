import { useEffect, useRef, type RefObject } from 'react'

/**
 * Observa si un elemento está en pantalla sin provocar renders:
 * devuelve un ref mutable que los bucles rAF consultan para pausarse.
 */
export function useInViewRef(target: RefObject<Element | null>, rootMargin = '10% 0px') {
  const inView = useRef(false)
  useEffect(() => {
    const el = target.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => (inView.current = entry.isIntersecting), { rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [target, rootMargin])
  return inView
}
