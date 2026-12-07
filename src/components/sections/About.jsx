import { Award, GraduationCap } from 'lucide-react'
import { ABOUT_DATA } from '../../data/portfolio'
import { Card, Reveal, Section, SectionHeader } from '../ui'

/**
 * About section presenting introduction, education details, and achievements
 * using the minimal dark card and typography system.
 */
export function About() {
  return (
    <Section id="about">
      <SectionHeader eyebrow={ABOUT_DATA.eyebrow} title={ABOUT_DATA.title} />

      <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-12">
        <Reveal delay={0.05} className="space-y-8 lg:col-span-7">
          <div className="space-y-5">
            {ABOUT_DATA.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-text-secondary sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {ABOUT_DATA.achievements?.length ? (
            <div className="border-t border-border pt-7">
              <div className="flex items-center gap-2.5">
                <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
                  {ABOUT_DATA.achievementsTitle}
                </h3>
              </div>

              <ul className="mt-4 space-y-3">
                {ABOUT_DATA.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="flex items-start gap-3 text-sm leading-relaxed text-text-primary/90 sm:text-[15px]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-5">
          <Card className="overflow-hidden p-0">
            <div className="flex items-center gap-2.5 border-b border-border px-6 py-4">
              <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                {ABOUT_DATA.educationTitle}
              </span>
            </div>
            <dl className="divide-y divide-border">
              {ABOUT_DATA.education.map((item) => (
                <div key={item.label} className="px-6 py-4">
                  <dt className="font-mono text-xs text-text-secondary">{item.label}</dt>
                  <dd className="mt-1 flex items-center gap-2.5 text-sm font-medium text-text-primary sm:text-[15px]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{item.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
