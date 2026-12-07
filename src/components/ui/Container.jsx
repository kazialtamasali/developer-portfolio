/**
 * Standard page width container enforcing consistent horizontal padding and max width.
 */
export function Container({ children, className = '', as: Component = 'div' }) {
  return (
    <Component className={`mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10 ${className}`.trim()}>
      {children}
    </Component>
  )
}
