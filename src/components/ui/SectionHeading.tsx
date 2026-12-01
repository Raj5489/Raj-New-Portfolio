import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  const reduced = useReducedMotion()

  return (
    <div
      className={clsx(
        'mb-12 max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: reduced ? 0 : 0.5 }}
          className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        initial={reduced ? false : { opacity: 0, y: 16 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{
          duration: reduced ? 0 : 0.55,
          delay: reduced || !eyebrow ? 0 : 0.08,
        }}
        className="text-3xl font-bold text-ink sm:text-4xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : 0.14 }}
          className="mt-3 text-muted leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
