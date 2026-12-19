type SectionHeadingProps = {
  eyebrow: string
  title: string
  className?: string
}

export function SectionHeading({ eyebrow, title, className = '' }: SectionHeadingProps) {
  return (
    <div className={`flex flex-col gap-gutter-sm ${className}`}>
      <span className="font-label text-label-md text-primary uppercase">{eyebrow}</span>
      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
        {title}
      </h2>
    </div>
  )
}
