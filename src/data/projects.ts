export type ProjectCategory = 'enterprise' | 'platform'

export type Project = {
  id: string
  indexLabel: string
  category: ProjectCategory
  title: string
  subtitle: string
  description: string
  highlights?: string[]
  badge?: string
  stack: string[]
  featured?: boolean
}

export const projectFilters = [
  { id: 'all', label: 'All (5)' },
  { id: 'enterprise', label: 'Enterprise & Safety' },
  { id: 'platform', label: 'Platforms & Portals' },
] as const

export type ProjectFilterId = (typeof projectFilters)[number]['id']

export const projects: Project[] = [
  {
    id: 'enterprise-saas',
    indexLabel: '01 / ENTERPRISE SAAS',
    category: 'enterprise',
    title: 'Enterprise SaaS Platform',
    subtitle: 'Role: Frontend Developer • 3 Major Release Cycles',
    description:
      'Owned frontend architecture, feature delivery, code reviews, and production releases across an enterprise SaaS platform serving cross-functional business workflows.',
    highlights: [
      'Implemented AES-256 encryption/decryption and configured strict Content Security Policy (CSP) headers.',
      'Integrated third-party payment gateways via REST APIs with 100% uptime since launch.',
      'Upgraded 30+ components to meet WCAG 2.1 AA accessibility compliance.',
      'Remediated 25+ Black Duck & SonarQube vulnerabilities and raised Jest coverage to 96%.',
    ],
    badge: '99% Uptime • 96% Coverage • 0 Critical CVEs',
    stack: ['React.js', 'TypeScript', 'Redux', 'React Query', 'Jest', 'REST APIs'],
    featured: true,
  },
  {
    id: 'pha-platform',
    indexLabel: '02 / WOLTERS KLUWER',
    category: 'enterprise',
    title: 'Process Hazard Analysis (PHA) Platform',
    subtitle: 'Client: Wolters Kluwer • Safety Engineering SPA',
    description:
      'Developed HAZOP and What-If analysis modules, configurable risk matrix interfaces, consequence severity scoring, and audit trail workflows for industrial safety compliance.',
    badge: '80–90% Faster Assessment',
    stack: ['React.js', 'TypeScript', 'Redux', 'Azure DevOps'],
  },
  {
    id: 'faydamx',
    indexLabel: '03 / REWARDS & LOYALTY',
    category: 'platform',
    title: 'FaydaMX',
    subtitle: 'Multi-City Merchant & Customer Platform',
    description:
      'Built maintainable multi-module interfaces for merchant and customer management, season-based configuration, operational tools, and analytics reporting dashboards.',
    stack: ['React.js', 'TypeScript', 'NestJS'],
  },
  {
    id: 'utec-ifa',
    indexLabel: '04 / INTERNAL OPERATIONS',
    category: 'platform',
    title: 'Utec IFA',
    subtitle: 'Role-Based Administrative Operations Platform',
    description:
      'Structured internal business operations through administrative panels, role-based access control (RBAC), real-time data updates, and reusable frontend architecture.',
    stack: ['React.js', 'RBAC', 'Real-Time Updates'],
  },
  {
    id: 'utec-pssp',
    indexLabel: '05 / PARTNER PORTAL',
    category: 'platform',
    title: 'Utec PSSP Portal',
    subtitle: 'Partner Self-Service Ecosystem',
    description:
      'Engineered accessible, performance-oriented partner onboarding, profile management, and secure service workflows within the Utec ecosystem.',
    stack: ['Next.js', 'AWS', 'Security'],
  },
]
