import { RESUME_DOWNLOAD_NAME, RESUME_PATH } from '../../data/profile'
import { Icon } from '../ui/Icon'

type ResumeLinkProps = {
  className?: string
}

export function ResumeLink({ className = '' }: ResumeLinkProps) {
  return (
    <a
      href={RESUME_PATH}
      download={RESUME_DOWNLOAD_NAME}
      aria-label="Download Resume PDF"
      className={`inline-flex items-center justify-center gap-gutter-xs rounded bg-surface-container-lowest text-on-surface border border-outline-variant font-body text-label-lg hover:bg-surface-container-low hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out ${className}`}
    >
      <Icon name="download" size={18} />
      <span>Download Resume</span>
    </a>
  )
}
