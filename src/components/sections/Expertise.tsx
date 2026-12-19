import { skillDomains } from '../../data/skills'
import { Container } from '../layout/Container'
import { Chip } from '../ui/Chip'
import { Icon, type IconName } from '../ui/Icon'
import { SectionHeading } from '../ui/SectionHeading'

export function Expertise() {
  return (
    <section id="expertise" className="bg-background py-gutter-xl md:py-section border-b border-outline-variant">
      <Container className="flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <SectionHeading
          className="max-w-2xl"
          eyebrow="Technical Expertise"
          title="Modern stack built for enterprise scale & AI-native delivery."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {skillDomains.map((domain) => (
            <article
              key={domain.title}
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md"
            >
              <header className="flex items-center gap-gutter-sm">
                <Icon name={domain.icon as IconName} size={22} className="text-primary" />
                <h3 className="font-headline text-title-lg text-on-surface">{domain.title}</h3>
              </header>

              {domain.tools ? (
                <ul className="flex flex-col gap-gutter-sm text-body-sm text-on-surface-variant">
                  {domain.tools.map((tool) => (
                    <li key={tool.name}>
                      <strong className="text-on-surface">{tool.name}</strong> — {tool.detail}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-wrap gap-gutter-sm">
                  {domain.chips?.map((chip) => (
                    <Chip key={chip.label} emphasized={chip.emphasized} bordered={!chip.emphasized}>
                      {chip.label}
                    </Chip>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
