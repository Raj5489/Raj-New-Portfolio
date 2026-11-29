import { forwardRef, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { clsx } from 'clsx'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'pass'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Magnetic pull toward the cursor (on by default for primary/pass). */
  magnetic?: boolean
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  className?: string
  children?: ReactNode
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  'aria-label'?: string
  title?: string
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-canvas hover:brightness-110 shadow-[0_8px_24px_-8px] shadow-accent/60',
  outline:
    'border border-line text-ink hover:border-accent hover:text-accent bg-transparent',
  ghost: 'text-ink hover:bg-white/5',
  pass: 'bg-pass text-canvas hover:brightness-110',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    className,
    type = 'button',
    magnetic,
    disabled,
    children,
    onClick,
    'aria-label': ariaLabel,
    title,
  },
  _ref,
) {
  const fine = useMediaQuery('(pointer: fine)')
  const reduced = useReducedMotion()

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 380, damping: 18 })
  const sy = useSpring(my, { stiffness: 380, damping: 18 })

  const magneticOn =
    (magnetic ?? (variant === 'primary' || variant === 'pass')) && fine && !reduced

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!magneticOn) return
    const el = e.currentTarget as HTMLButtonElement
    const r = el.getBoundingClientRect()
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.35)
    my.set((e.clientY - (r.top + r.height / 2)) * 0.35)
  }

  const handleLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.button
      ref={_ref}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
      style={magneticOn ? { x: sx, y: sy } : undefined}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-lg font-display font-semibold transition-all duration-200 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </motion.button>
  )
})
