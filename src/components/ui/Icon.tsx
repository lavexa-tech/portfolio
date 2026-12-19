import {
  Accessibility,
  ArrowDown,
  ArrowLeftRight,
  Blocks,
  BookOpen,
  Bot,
  ClipboardCheck,
  Code2,
  Copy,
  Database,
  Download,
  Gauge,
  Landmark,
  Lock,
  Mail,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react'

const icons = {
  accessibility: Accessibility,
  architecture: Blocks,
  arrowDown: ArrowDown,
  bot: Bot,
  close: X,
  code: Code2,
  copy: Copy,
  database: Database,
  download: Download,
  encrypted: Lock,
  fundamentals: Landmark,
  mail: Mail,
  menu: Menu,
  ownership: Users,
  pin: MapPin,
  research: BookOpen,
  security: ShieldCheck,
  sparkles: Sparkles,
  speed: Gauge,
  sync: ArrowLeftRight,
  terminal: Terminal,
  testing: ClipboardCheck,
  trophy: Trophy,
} as const

export type IconName = keyof typeof icons

type IconProps = {
  name: IconName
  className?: string
  size?: number
}

export function Icon({ name, className, size = 18 }: IconProps) {
  const Lucide: LucideIcon = icons[name]
  return <Lucide aria-hidden="true" className={className} size={size} strokeWidth={1.8} />
}
