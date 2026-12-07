import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

/**
 * Reusable external icon link pill with subtle border and hover transitions.
 */
export function IconLink({ href, label, icon: Icon, showArrow = true, className = '' }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      whileHover={{ y: -1.5 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className={`group inline-flex items-center gap-2.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-medium text-text-secondary transition-colors duration-200 hover:border-border-strong hover:bg-surface-hover hover:text-text-primary ${className}`.trim()}
    >
      {Icon ? (
        <Icon className="h-4 w-4 text-text-secondary transition-colors duration-200 group-hover:text-accent" />
      ) : null}
      <span>{label}</span>
      {showArrow ? (
        <ArrowUpRight
          className="h-3.5 w-3.5 text-text-secondary/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text-primary"
          aria-hidden="true"
        />
      ) : null}
    </motion.a>
  )
}
