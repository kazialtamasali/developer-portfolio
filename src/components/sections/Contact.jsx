import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import { CONTACT_DATA, SOCIAL_LINKS } from '../../data/portfolio'
import {
  Button,
  Card,
  GitHubIcon,
  IconLink,
  LinkedInIcon,
  Reveal,
  Section,
  SectionHeader,
} from '../ui'

const SOCIAL_ICON_MAP = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
}

/**
 * Contact section offering direct email and social links without a fake form.
 */
export function Contact() {
  const [copied, setCopied] = useState(false)
  const resetTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email)
      setCopied(true)
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
      resetTimerRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback: ignore if clipboard access is unavailable
    }
  }

  return (
    <Section id="contact">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow={CONTACT_DATA.eyebrow}
            title={CONTACT_DATA.title}
            subtitle={CONTACT_DATA.description}
          />
        </div>

        <Reveal delay={0.08} className="lg:col-span-7">
          <Card className="space-y-6 p-6 sm:p-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                Direct Email
              </p>
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="mt-2 inline-block break-all text-lg font-medium text-text-primary transition-colors duration-200 hover:text-accent sm:text-xl"
              >
                {CONTACT_DATA.email}
              </a>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button
                  href={`mailto:${CONTACT_DATA.email}`}
                  variant="primary"
                  size="md"
                  icon={Mail}
                  iconPosition="left"
                >
                  Send Email
                </Button>

                <Button
                  onClick={handleCopyEmail}
                  variant="secondary"
                  size="md"
                  icon={copied ? Check : Copy}
                  iconPosition="left"
                >
                  {copied ? 'Copied' : 'Copy Email'}
                </Button>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                Profiles
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-3">
                {SOCIAL_LINKS.map((social) => {
                  const IconComponent = SOCIAL_ICON_MAP[social.id]
                  return (
                    <IconLink
                      key={social.id}
                      href={social.href}
                      label={social.label}
                      icon={IconComponent}
                    />
                  )
                })}
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
