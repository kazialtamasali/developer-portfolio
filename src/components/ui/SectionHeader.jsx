import { Reveal } from './Reveal'

/**
 * Consistent minimal section heading with monospace eyebrow, title, and optional subtitle.
 */
export function SectionHeader({ eyebrow, title, subtitle, className = '' }) {
  return (
    <Reveal className={`max-w-2xl ${className}`.trim()}>
      {eyebrow ? (
        <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-[17px]">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  )
}
