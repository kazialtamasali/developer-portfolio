import { ArrowUp } from 'lucide-react'
import { SITE_META, SOCIAL_LINKS } from '../../data/portfolio'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { Container, GitHubIcon, LinkedInIcon } from '../ui'

const SOCIAL_ICON_MAP = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
}

/**
 * Minimal dark footer with name placeholder, social links, dynamic copyright year,
 * and a smooth-scrolling back-to-top action.
 */
export function Footer() {
  const { scrollToHash } = useSmoothScroll()
  const currentYear = new Date().getFullYear()

  const handleBackToTop = (event) => {
    event.preventDefault()
    scrollToHash('#home')
  }

  return (
    <footer className="border-t border-border bg-bg py-10">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-text-secondary">
            <span className="font-medium text-text-primary">{SITE_META.name}</span>
            <span className="text-border-strong" aria-hidden="true">
              ·
            </span>
            <span>&copy; {currentYear} All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map((social) => {
                const IconComponent = SOCIAL_ICON_MAP[social.id]
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors duration-200 hover:text-accent"
                  >
                    {IconComponent ? <IconComponent className="h-4 w-4" /> : null}
                    <span>{social.label}</span>
                  </a>
                )
              })}
            </div>

            <span className="h-4 w-px bg-border" aria-hidden="true" />

            <a
              href="#home"
              onClick={handleBackToTop}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors duration-200 hover:text-text-primary"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
