import { aboutCopy, aboutStrengths } from '../../data/about'
import { Container } from '../layout/Container'
import { Icon, type IconName } from '../ui/Icon'

export function About() {
  return (
    <section id="about" className="bg-surface py-gutter-xl md:py-section border-b border-outline-variant">
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-primary uppercase">{aboutCopy.eyebrow}</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            {aboutCopy.title}
          </h2>
          {aboutCopy.paragraphs.map((paragraph) => (
            <p key={paragraph} className="font-body text-body-md text-on-surface-variant text-pretty">
              {paragraph}
            </p>
          ))}
          <blockquote className="bg-secondary-container text-primary rounded-lg p-gutter-md mt-gutter-xs">
            <p className="font-body text-body-md text-pretty">"{aboutCopy.quote}"</p>
          </blockquote>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          {aboutStrengths.map((item) => (
            <article
              key={item.title}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs md:gap-gutter-sm"
            >
              <Icon name={item.icon as IconName} size={24} className="text-primary" />
              <h3 className="font-body text-title-md text-on-surface">{item.title}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
