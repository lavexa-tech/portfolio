import {
  aiLifecycleSteps,
  aiLifecycleToolsDesktop,
  aiLifecycleToolsMobile,
  aiStrategyCopy,
  aiWorkflowCards,
} from '../../data/aiLifecycle'
import { Container } from '../layout/Container'

type LifecyclePipelineProps = {
  tools: string
  compact?: boolean
}

function LifecyclePipeline({ tools, compact = false }: LifecyclePipelineProps) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-md text-primary uppercase">
          AI-Native Development Lifecycle
        </span>
        <span className="font-label text-label-sm text-on-surface-variant">{tools}</span>
      </div>
      <div
        className={`grid gap-gutter-sm items-stretch ${
          compact ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
        }`}
      >
        {aiLifecycleSteps.map((item) => (
          <div
            key={item.step}
            className={`rounded flex flex-col justify-between gap-1 ${
              compact ? 'p-gutter-sm' : 'p-gutter-sm md:p-gutter-md'
            } ${
              item.highlighted
                ? 'bg-secondary-container border border-primary'
                : 'bg-surface border border-outline-variant'
            }`}
          >
            <span className="font-label text-label-sm text-primary tabular-nums">{item.step}</span>
            <span
              className={`font-body text-label-lg ${item.highlighted ? 'text-primary' : 'text-on-surface'}`}
            >
              {item.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function AiStrategy() {
  return (
    <section id="ai-strategy" className="bg-surface py-gutter-xl md:py-section border-b border-outline-variant">
      <Container>
        <div className="md:hidden">
          <LifecyclePipeline tools={aiLifecycleToolsMobile} compact />
        </div>

        <div className="hidden md:flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
            <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-primary uppercase">
                {aiStrategyCopy.eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                {aiStrategyCopy.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
                {aiStrategyCopy.intro}
              </p>
            </div>
            <div className="lg:col-span-5">
              <blockquote className="bg-secondary-container text-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase">{aiStrategyCopy.philosophyLabel}</span>
                <p className="font-body text-title-md text-pretty">"{aiStrategyCopy.philosophyQuote}"</p>
                <p className="font-body text-body-sm text-on-secondary-container text-pretty">
                  {aiStrategyCopy.philosophyDetail}
                </p>
              </blockquote>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {aiWorkflowCards.map((card) => (
              <article
                key={card.label}
                className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="font-label text-label-md text-primary tabular-nums">{card.label}</span>
                <h3 className="font-headline text-title-lg text-on-surface">{card.title}</h3>
                <ul className="flex flex-col gap-1.5 text-body-sm text-on-surface-variant list-disc pl-4">
                  {card.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <LifecyclePipeline tools={aiLifecycleToolsDesktop} />
        </div>
      </Container>
    </section>
  )
}
