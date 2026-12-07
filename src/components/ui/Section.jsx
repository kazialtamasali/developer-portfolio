import { Container } from './Container'

/**
 * Consistent page section wrapper with top divider border and vertical rhythm.
 */
export function Section({ id, children, className = '', containerClassName = '' }) {
  return (
    <section
      id={id}
      className={`border-t border-border py-20 sm:py-24 lg:py-28 ${className}`.trim()}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
