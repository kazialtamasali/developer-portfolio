import { Binary, Brain, Code2, Database, Layout, Palette, Server, Wrench } from 'lucide-react'
import { SKILLS_DATA } from '../../data/portfolio'
import { Card, Reveal, Section, SectionHeader, Tag } from '../ui'

const CATEGORY_ICON_MAP = {
  code: Code2,
  brain: Brain,
  layout: Layout,
  palette: Palette,
  server: Server,
  database: Database,
  binary: Binary,
  wrench: Wrench,
}

/**
 * Skills section presenting categorized editable skill placeholders.
 */
export function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        eyebrow={SKILLS_DATA.eyebrow}
        title={SKILLS_DATA.title}
        subtitle={SKILLS_DATA.subtitle}
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
        {SKILLS_DATA.categories.map((category, index) => {
          const IconComponent = CATEGORY_ICON_MAP[category.icon] || Code2
          return (
            <Reveal key={category.id} delay={index * 0.05}>
              <Card className="flex h-full flex-col">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg text-accent">
                    <IconComponent className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold tracking-tight text-text-primary">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
