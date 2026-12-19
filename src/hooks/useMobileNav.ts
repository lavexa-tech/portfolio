import { useState } from 'react'

export function useMobileNav() {
  const [open, setOpen] = useState(false)

  function toggle() {
    setOpen((current) => !current)
  }

  function close() {
    setOpen(false)
  }

  return { open, toggle, close }
}
