import { education, experienceRoles } from '../../data/experience'
import { Container } from '../layout/Container'
import { Chip } from '../ui/Chip'

export function Experience() {
  return (
    <section id="experience" className="bg-background py-gutter-xl md:py-section border-b border-outline-variant">
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl">
        <div className="lg:col-span-4 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-primary uppercase">Professional Journey</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            4+ years shipping production software.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Consistent ownership across Agile/Scrum sprints, daily CI/CD deployments, and enterprise
            client delivery.
          </p>

          <div className="bg-surface border border-outline-variant rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm mt-gutter-xs">
            <span className="font-label text-label-md text-primary uppercase">Education</span>
            <h3 className="font-body text-title-md text-on-surface text-balance">{education.school}</h3>
            <p className="font-body text-body-sm text-on-surface-variant">{education.degree}</p>
            <span className="font-label text-label-md text-on-surface tabular-nums">{education.cgpa}</span>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-gutter-md md:gap-gutter-lg">
          {experienceRoles.map((role) => (
            <article
              key={role.company}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex flex-wrap items-start justify-between gap-gutter-sm">
                <div>
                  <h3 className="font-headline text-title-lg text-on-surface">{role.company}</h3>
                  <p className="font-body text-title-md text-primary">{role.title}</p>
                </div>
                <div className="flex flex-col items-start sm:items-end gap-1">
                  <span
                    className={`px-3 py-1 rounded-full font-label text-label-sm tabular-nums ${
                      role.current
                        ? 'bg-secondary-container text-primary'
                        : 'bg-surface-container-low text-on-surface-variant border border-outline-variant'
                    }`}
                  >
                    {role.period}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant">{role.location}</span>
                </div>
              </div>
              <ul className="flex flex-col gap-gutter-sm text-body-md text-on-surface-variant list-disc pl-5 text-pretty">
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <footer className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-on-surface-variant uppercase">Tech Stack</span>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  {role.stack.map((item) => (
                    <Chip key={item} className="text-label-sm">
                      {item}
                    </Chip>
                  ))}
                </div>
              </footer>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
