import { Container } from './Container'

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant py-gutter-lg">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-center sm:text-left">
        <p className="font-body text-body-sm text-on-surface-variant">
          © 2026 Chetan Patil. Built with React.js | Next.js.
        </p>
        <p className="font-label text-label-sm text-on-surface-variant">
          Frontend Engineer • Pune, India
        </p>
      </Container>
    </footer>
  )
}
