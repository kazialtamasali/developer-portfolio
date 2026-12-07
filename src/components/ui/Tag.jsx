/**
 * Minimal monospace pill/tag for skills and project technologies.
 */
export function Tag({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-border bg-bg px-2.5 py-1 font-mono text-xs text-text-secondary ${className}`.trim()}
    >
      {children}
    </span>
  )
}
