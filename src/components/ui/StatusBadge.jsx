/**
 * Minimal status indicator pill using secondary dark surface and subtle accent dot.
 */
export function StatusBadge({ label, className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-text-secondary ${className}`.trim()}
    >
      <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
