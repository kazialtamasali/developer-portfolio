import { motion } from 'motion/react'

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1]

export const DEFAULT_VIEWPORT = {
  once: true,
  amount: 0.15,
}

/**
 * Reusable scroll-triggered reveal wrapper for consistent, lightweight section entrance animations.
 */
export function Reveal({ children, delay = 0, y = 16, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={DEFAULT_VIEWPORT}
      transition={{ duration: 0.45, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
