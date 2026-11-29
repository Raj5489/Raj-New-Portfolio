import type { HTMLAttributes } from 'react'
import { clsx } from 'clsx'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
}

/** Glass panel used across sections. */
export function Card({
  interactive = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      data-cursor={interactive ? 'hover' : undefined}
      className={clsx(
        'glass rounded-2xl',
        interactive &&
          'transition-transform duration-300 hover:-translate-y-1 hover:border-accent/60',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
