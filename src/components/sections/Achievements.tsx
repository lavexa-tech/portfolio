import { achievements } from '../../data/achievements'
import { Container } from '../layout/Container'
import { Icon, type IconName } from '../ui/Icon'
import { SectionHeading } from '../ui/SectionHeading'

export function Achievements() {
  return (
    <section id="achievements" className="bg-surface py-gutter-xl md:py-section border-b border-outline-variant">
      <Container className="flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <SectionHeading eyebrow="Recognition & Milestones" title="Achievements beyond the sprint." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {achievements.map((item) => (
            <article
              key={item.title}
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <Icon name={item.icon as IconName} size={24} className="text-primary" />
              <h3 className="font-headline text-title-lg text-on-surface tabular-nums">{item.title}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
