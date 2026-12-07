import { useCallback } from 'react'

/**
 * Smoothly scrolls to a hash anchor target on the page, respecting reduced motion.
 */
export function useSmoothScroll() {
  const scrollToHash = useCallback((href, onAfterScroll) => {
    if (!href || !href.startsWith('#')) {
      if (onAfterScroll) onAfterScroll()
      return
    }

    const targetId = href.slice(1)
    const targetElement = document.getElementById(targetId)

    if (targetElement) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      targetElement.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }

    if (window.location.hash !== href) {
      window.history.pushState(null, '', href)
    }

    if (onAfterScroll) onAfterScroll()
  }, [])

  return { scrollToHash }
}
