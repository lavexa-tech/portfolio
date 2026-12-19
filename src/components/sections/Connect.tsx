import { profile } from '../../data/profile'
import { useCopyEmail } from '../../hooks/useCopyEmail'
import { Container } from '../layout/Container'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'

export function Connect() {
  const { copied, copyEmail } = useCopyEmail(profile.email)

  return (
    <section id="connect" className="bg-background py-gutter-xl md:py-section">
      <Container>
        <div className="bg-surface border border-outline-variant rounded-xl p-gutter-md md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-primary uppercase">Let's Connect</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Have an interesting product or engineering challenge?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
              I'm always interested in connecting with engineers, product teams, founders, and
              organizations building meaningful technology products — whether it's frontend
              architecture, enterprise SaaS, or scalable web applications.
            </p>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs">
              <Button href={`mailto:${profile.email}`} variant="primary" className="px-3 sm:px-gutter-lg">
                <Icon name="mail" size={18} />
                <span>Email Chetan</span>
              </Button>
              <Button variant="secondary" onClick={copyEmail} className="px-3 sm:px-gutter-lg">
                <Icon name="copy" size={18} />
                <span>{copied ? 'Copied!' : 'Copy Email'}</span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">Email</span>
              <a href={`mailto:${profile.email}`} className="font-body text-title-md text-on-surface hover:text-primary">
                {profile.email}
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">Phone</span>
              <a href={profile.phoneHref} className="font-body text-title-md text-on-surface tabular-nums hover:text-primary">
                {profile.phone}
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">Location</span>
              <span className="font-body text-title-md text-on-surface">{profile.location}</span>
            </div>
            <div className="pt-gutter-sm border-t border-outline-variant flex flex-wrap items-center gap-gutter-sm">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-surface-container-low text-on-surface border border-outline-variant font-label text-label-md hover:border-primary hover:text-primary transition-colors duration-150 ease-out"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
