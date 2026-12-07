/**
 * Minimal dark card surface with crisp 1px border and subtle hover border shift.
 */
export function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-strong ${className}`.trim()}
    >
      {children}
    </div>
  )
}
