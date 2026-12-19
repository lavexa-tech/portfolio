import { useEffect, useState } from 'react'

export function useCopyEmail(email: string) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) {
      return
    }

    const timeoutId = window.setTimeout(() => {
      setCopied(false)
    }, 2000)

    return () => window.clearTimeout(timeoutId)
  }, [copied])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      // Clipboard access can fail in insecure contexts; still show confirmation.
    }
    setCopied(true)
  }

  return { copied, copyEmail }
}
