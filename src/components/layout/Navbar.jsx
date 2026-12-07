import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, SITE_META } from '../../data/portfolio'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { Container } from '../ui'

/**
 * Sticky minimal dark navigation bar with smooth scrolling and responsive mobile menu.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const { scrollToHash } = useSmoothScroll()

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (event, link) => {
    event.preventDefault()
    setActiveId(link.id)
    scrollToHash(link.href, () => setMobileOpen(false))
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-border bg-bg"
    >
      <Container>
        <nav
          aria-label="Primary Navigation"
          className="flex h-16 items-center justify-between gap-6"
        >
          {/* Brand mark & name */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, NAV_LINKS[0])}
            className="group inline-flex min-w-0 items-center gap-3 text-sm font-semibold tracking-tight text-text-primary transition-colors duration-200 hover:text-accent"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-surface font-mono text-xs font-medium text-accent transition-colors duration-200 group-hover:border-accent">
              {SITE_META.brandMark}
            </span>
            <span className="truncate">{SITE_META.brandName}</span>
          </a>

          {/* Desktop navigation links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative inline-flex items-center px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-text-primary'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-indicator"
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute right-3.5 bottom-1 left-3.5 h-0.5 rounded-full bg-accent"
                      />
                    ) : null}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Mobile hamburger toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-colors duration-200 hover:border-border-strong hover:text-text-primary md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </Container>

      {/* Mobile drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-bg md:hidden"
          >
            <Container className="py-3">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeId === link.id
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                          isActive
                            ? 'bg-surface text-text-primary border border-border'
                            : 'text-text-secondary hover:bg-surface/60 hover:text-text-primary border border-transparent'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        ) : null}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  )
}
