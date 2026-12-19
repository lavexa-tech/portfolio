import type { HTMLAttributes, ReactNode } from 'react'

type CardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode
  as?: 'article' | 'div'
}

export function Card({ children, className = '', as = 'article', ...rest }: CardProps) {
  const classes = `bg-surface-container-lowest border border-outline-variant rounded-lg ${className}`

  if (as === 'div') {
    return (
      <div className={classes} {...rest}>
        {children}
      </div>
    )
  }

  return (
    <article className={classes} {...rest}>
      {children}
    </article>
  )
}
