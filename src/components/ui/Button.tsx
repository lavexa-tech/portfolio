import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

const variantClass: Record<Variant, string> = {
  primary:
    'bg-primary text-on-primary border-transparent hover:bg-primary-container',
  secondary:
    'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-surface-container-low hover:border-primary',
}

const baseClass =
  'inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm rounded font-body text-label-lg transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'

type CommonProps = {
  variant?: Variant
  className?: string
  children: ReactNode
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = 'primary', className = '', children, ...rest } = props
  const classes = `${baseClass} border px-3 sm:px-gutter-lg py-3 ${variantClass[variant]} ${className}`

  if ('href' in rest && rest.href) {
    const { href, ...anchorRest } = rest
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
