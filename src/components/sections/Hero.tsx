import { profile } from '../../data/profile'
import { ResumeLink } from '../layout/ResumeLink'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Container } from '../layout/Container'

export function Hero() {
  return (
    <section className="bg-background py-gutter-xl md:py-section-lg border-b border-outline-variant">
      <Container>
        <div className="max-w-3xl flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary-container text-primary font-label text-label-md">
              <Icon name="pin" size={16} />
              <span>
                {profile.name} • {profile.locationShort} • {profile.experience}
              </span>
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Building scalable products with React, TypeScript & AI-Native Engineering.
            </h1>
            <p className="font-headline text-headline-md text-primary text-balance">
              Frontend Engineer specializing in enterprise SaaS, modern architecture, and AI-assisted
              workflows.
            </p>
          </div>

          <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
            I build secure, scalable, and maintainable applications by combining strong engineering
            fundamentals with modern AI-native development workflows.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs">
            <Button href="#projects" variant="primary">
              <span>Explore My Work</span>
              <Icon name="arrowDown" size={18} />
            </Button>

            <div className="grid grid-cols-2 sm:flex sm:items-center gap-gutter-sm sm:gap-gutter-md">
              <Button href="#connect" variant="secondary" className="px-3 sm:px-gutter-lg">
                Let's Connect
              </Button>
              <ResumeLink className="px-3 sm:px-gutter-lg py-3" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
