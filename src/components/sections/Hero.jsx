import { motion } from 'motion/react'
import { ArrowRight, Download } from 'lucide-react'
import { SITE_META, SOCIAL_LINKS } from '../../data/portfolio'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import {
  Button,
  Container,
  GitHubIcon,
  IconLink,
  LinkedInIcon,
  StatusBadge,
} from '../ui'

const SOCIAL_ICON_MAP = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

/**
 * Minimal Dark Hero Section with balanced typographic hierarchy,
 * primary/secondary actions, social links, and lightweight Motion choreography.
 */
export function Hero() {
  const { scrollToHash } = useSmoothScroll()
  const taglineParts = SITE_META.tagline.split('|').map((part) => part.trim())

  const handleWorkClick = (event) => {
    event.preventDefault()
    scrollToHash('#projects')
  }

  return (
    <section
      id="home"
      className="flex min-h-[calc(100vh-4rem)] items-center py-16 sm:py-24 lg:py-28"
    >
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Optional neutral student/builder status indicator */}
          {SITE_META.status?.show ? (
            <motion.div variants={itemVariants} className="mb-8">
              <StatusBadge label={SITE_META.status.label} />
            </motion.div>
          ) : null}

          {/* Small introductory text */}
          <motion.p
            variants={itemVariants}
            className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent sm:text-sm"
          >
            {SITE_META.intro}
          </motion.p>

          {/* Main heading */}
          <motion.h1
            variants={itemVariants}
            className="mt-4 text-4xl font-semibold tracking-tight text-text-primary sm:text-6xl lg:text-7xl lg:leading-[1.06]"
          >
            {SITE_META.name}
          </motion.h1>

          {/* Professional tagline */}
          <motion.p
            variants={itemVariants}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-lg font-medium text-text-primary/90 sm:text-xl lg:text-2xl"
          >
            {taglineParts.map((part, index) => (
              <span key={part} className="inline-flex items-center gap-3">
                <span>{part}</span>
                {index < taglineParts.length - 1 ? (
                  <span className="text-border-strong select-none" aria-hidden="true">
                    |
                  </span>
                ) : null}
              </span>
            ))}
          </motion.p>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg"
          >
            {SITE_META.description}
          </motion.p>

          {/* Primary & secondary CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <Button
              href="#projects"
              onClick={handleWorkClick}
              variant="primary"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
            >
              View My Work
            </Button>

            <Button
              href={SITE_META.resumeUrl}
              download={SITE_META.resumeFileName}
              variant="secondary"
              size="lg"
              icon={Download}
              iconPosition="left"
            >
              Download Resume
            </Button>
          </motion.div>

          {/* Social links divider bar */}
          <motion.div
            variants={itemVariants}
            className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-7 sm:mt-16"
          >
            <div className="flex flex-wrap items-center gap-3">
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
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
