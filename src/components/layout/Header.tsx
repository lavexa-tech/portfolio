import { navItems, profile } from '../../data/profile'
import { useMobileNav } from '../../hooks/useMobileNav'
import { Icon } from '../ui/Icon'
import { Container } from './Container'
import { ResumeLink } from './ResumeLink'

export function Header() {
  const { open, toggle, close } = useMobileNav()

  return (
    <header className="sticky top-0 z-40 bg-background/95 border-b border-outline-variant">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-on-primary"
      >
        Skip to content
      </a>
      <Container className="h-16 flex items-center justify-between gap-gutter-sm md:gap-gutter-md">
        <a
          href="#top"
          className="inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded shrink-0"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-primary text-on-primary font-headline text-title-md">
            {profile.initials}
          </span>
          <span className="hidden sm:inline font-body text-title-md text-on-surface">{profile.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-body text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-150 ease-out"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
          <ResumeLink className="px-3 sm:px-gutter-md py-2" />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={toggle}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 ease-out"
          >
            <Icon name={open ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </Container>

      {open ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-md"
        >
          <Container className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm px-0">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className="px-3 py-2 rounded bg-surface text-on-surface-variant hover:text-primary font-body text-label-lg"
              >
                {item.label}
              </a>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  )
}
