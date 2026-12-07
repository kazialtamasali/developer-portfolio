import { motion } from 'motion/react'
import { ExternalLink, FolderGit2 } from 'lucide-react'
import { PROJECTS_DATA } from '../../data/portfolio'
import {
  Card,
  EASE_OUT_EXPO,
  GitHubIcon,
  Reveal,
  Section,
  SectionHeader,
  Tag,
} from '../ui'

/**
 * Renders an external project link when a URL is configured.
 */
function ProjectLink({ href, label, icon: Icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link inline-flex items-center gap-2 text-xs font-medium text-text-secondary transition-colors duration-200 hover:text-accent"
    >
      <Icon
        className="h-3.5 w-3.5 shrink-0 transition-colors duration-200 group-hover/link:text-accent"
        aria-hidden="true"
      />
      <span>{label}</span>
    </a>
  )
}

/**
 * Projects showcase section with minimal dark cards and verified project details.
 */
export function Projects() {
  return (
    <Section id="projects">
      <SectionHeader
        eyebrow={PROJECTS_DATA.eyebrow}
        title={PROJECTS_DATA.title}
        subtitle={PROJECTS_DATA.subtitle}
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
        {PROJECTS_DATA.items.map((project, index) => {
          const hasGithub = Boolean(project.githubUrl && project.githubUrl !== '#')
          const hasLive = Boolean(project.liveUrl && project.liveUrl !== '#')

          return (
            <Reveal key={project.id} delay={index * 0.06} className="h-full">
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="h-full"
              >
                <Card className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-medium text-accent">
                          {project.index}
                        </span>
                        {project.status ? (
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                              project.status === 'Completed'
                                ? 'border-accent/35 bg-bg text-accent'
                                : 'border-border bg-bg text-text-secondary'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                project.status === 'Completed' ? 'bg-accent' : 'bg-text-secondary/70'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{project.status}</span>
                          </span>
                        ) : null}
                      </div>
                      <FolderGit2
                        className="h-4.5 w-4.5 shrink-0 text-text-secondary"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-text-primary">
                      {project.title}
                    </h3>

                    {project.note ? (
                      <p className="mt-1.5 font-mono text-[11px] text-accent/90">
                        {project.note}
                      </p>
                    ) : null}

                    <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-border pt-4">
                    {hasGithub ? (
                      <ProjectLink href={project.githubUrl} label="GitHub" icon={GitHubIcon} />
                    ) : null}
                    {hasLive ? (
                      <ProjectLink href={project.liveUrl} label="Live Demo" icon={ExternalLink} />
                    ) : null}
                    {!hasGithub && !hasLive ? (
                      <span className="font-mono text-[11px] text-text-secondary/65">
                        Repository &amp; demo links not published yet
                      </span>
                    ) : null}
                  </div>
                </Card>
              </motion.article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
