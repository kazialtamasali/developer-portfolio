import { motion } from 'motion/react'

const VARIANT_CLASSES = {
  primary:
    'bg-accent text-bg border border-accent hover:bg-accent-hover hover:border-accent-hover font-medium',
  secondary:
    'bg-surface text-text-primary border border-border hover:bg-surface-hover hover:border-border-strong font-medium',
  ghost:
    'bg-transparent text-text-secondary border border-transparent hover:text-text-primary hover:bg-surface font-medium',
}

const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-sm gap-2 rounded-lg',
  md: 'h-11 px-5 text-sm sm:text-[15px] gap-2.5 rounded-lg',
  lg: 'h-12 px-6 text-base gap-2.5 rounded-lg',
}

/**
 * Reusable Button component supporting links, downloads, and button actions
 * with subtle Motion hover and press feedback.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  download,
  external = false,
  icon: Icon,
  iconPosition = 'right',
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center whitespace-nowrap transition-colors duration-200 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2'

  const classes = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
    SIZE_CLASSES[size] || SIZE_CLASSES.md
  } ${className}`.trim()

  const content = (
    <>
      {Icon && iconPosition === 'left' ? <Icon className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
      <span>{children}</span>
      {Icon && iconPosition === 'right' ? <Icon className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
    </>
  )

  const motionProps = {
    whileHover: { y: -1.5 },
    whileTap: { scale: 0.985 },
    transition: { duration: 0.16, ease: [0.22, 1, 0.36, 1] },
  }

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        className={classes}
        {...motionProps}
        {...props}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button type={type} onClick={onClick} className={classes} {...motionProps} {...props}>
      {content}
    </motion.button>
  )
}
