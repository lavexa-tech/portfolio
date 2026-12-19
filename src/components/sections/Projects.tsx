import { projectFilters } from '../../data/projects'
import { useProjectFilter } from '../../hooks/useProjectFilter'
import { Container } from '../layout/Container'
import { Chip } from '../ui/Chip'
import { SectionHeading } from '../ui/SectionHeading'

export function Projects() {
  const { filter, setFilter, visibleProjects } = useProjectFilter()

  return (
    <section id="projects" className="bg-background py-gutter-xl md:py-section border-b border-outline-variant">
      <Container className="flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-lg">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected enterprise & product engineering."
          />

          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter projects by category">
            {projectFilters.map((item) => {
              const active = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.id)}
                  className={`px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors duration-150 ease-out ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant hover:border-primary hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className={`bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col justify-between ${
                project.featured
                  ? 'lg:col-span-2 p-gutter-md md:p-gutter-xl gap-gutter-md md:gap-gutter-lg'
                  : 'h-full p-gutter-md md:p-gutter-lg gap-gutter-md'
              }`}
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-primary tabular-nums">
                    {project.indexLabel}
                  </span>
                  {project.badge ? (
                    <span className="px-3 py-1 rounded-full bg-secondary-container text-primary font-label text-label-sm tabular-nums">
                      {project.badge}
                    </span>
                  ) : null}
                </div>
                <header className="flex flex-col gap-1">
                  <h3
                    className={`font-headline text-on-surface ${
                      project.featured ? 'text-headline-md' : 'text-title-lg'
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">{project.subtitle}</p>
                </header>
                <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-3xl">
                  {project.description}
                </p>
                {project.highlights ? (
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xs md:gap-gutter-sm text-body-sm text-on-surface-variant list-disc pl-5">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <footer className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center gap-gutter-sm">
                {project.stack.map((item) => (
                  <Chip key={item} className="text-label-sm">
                    {item}
                  </Chip>
                ))}
              </footer>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
