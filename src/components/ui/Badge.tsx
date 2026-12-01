import type { ReactNode } from 'react'
import { clsx } from 'clsx'

export type BadgeTone = 'accent' | 'pass' | 'warn' | 'bug' | 'neutral'

interface BadgeProps {
  children: ReactNode
  tone?: BadgeTone
  className?: string
  wrap?: boolean
}

const toneClasses: Record<BadgeTone, string> = {
  accent: 'bg-accent/15 text-accent border-accent/30',
  pass: 'bg-pass/15 text-pass border-pass/30',
  warn: 'bg-warn/15 text-warn border-warn/30',
  bug: 'bg-bug/15 text-bug border-bug/30',
  neutral: 'bg-white/5 text-muted border-line',
}

export function Badge({ children, tone = 'neutral', className, wrap = false }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        wrap ? 'whitespace-normal break-words' : 'whitespace-nowrap',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
