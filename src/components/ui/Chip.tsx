import type { ReactNode } from 'react'

type ChipProps = {
  children: ReactNode
  emphasized?: boolean
  bordered?: boolean
  className?: string
}

export function Chip({
  children,
  emphasized = false,
  bordered = false,
  className = '',
}: ChipProps) {
  const tone = emphasized
    ? 'bg-secondary-container text-primary'
    : 'bg-surface-container-low text-on-surface-variant'
  const border = bordered ? 'border border-outline-variant' : ''

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full font-label text-label-md ${tone} ${border} ${className}`}
    >
      {children}
    </span>
  )
}
