import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'
import './Pill.css'

/**
 * Pastilla (manual › 7): frase corta en condensada (Antonio) dentro de una pastilla redonda.
 * Variantes: azul · blanco · contorno · bloque (blanca con sombra dura desplazada — una por pieza).
 */
type Variant = 'azul' | 'blanco' | 'contorno' | 'bloque'

type Props<T extends ElementType> = {
  as?: T
  variant?: Variant
  children: ReactNode
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children'>

export function Pill<T extends ElementType = 'span'>(props: Props<T>) {
  const { as, variant = 'contorno', className, children, ...rest } = props as Props<T> & { className?: string }
  const Tag = (as ?? 'span') as ElementType
  return (
    <Tag className={`pill pill--${variant} ${className ?? ''}`} {...rest}>
      {children}
    </Tag>
  )
}
