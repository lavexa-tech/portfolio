export const education = {
  school: 'Vishwakarma Institute of Technology, Pune',
  degree: 'B.Tech in Computer Engineering',
  cgpa: 'CGPA: 8.26',
} as const

export const experienceRoles = [
  {
    company: 'iProgrammer Solutions Pvt. Ltd.',
    title: 'Frontend Developer',
    period: 'June 2025 – Current',
    location: 'Pune',
    current: true,
    bullets: [
      'Led end-to-end feature development across 3 major release cycles in React.js & TypeScript, collaborating with 10+ stakeholders at a 99.9%+ sprint completion rate.',
      'Implemented AES-256 encryption, CSP & security headers, and remediated 25+ Black Duck / SonarQube vulnerabilities (zero critical CVEs).',
      'Integrated third-party payment gateway via REST APIs (100% uptime) and achieved WCAG 2.1 AA compliance across 30+ components.',
      'Sustained 99% system uptime resolving production incidents and raised Jest unit/integration test coverage to 96%.',
    ],
    stack: [
      'React.js',
      'TypeScript',
      'Redux & Thunk',
      'React Query',
      'Jest',
      'LaunchDarkly',
      'GitHub Actions',
      'WCAG 2.1 AA',
    ],
  },
  {
    company: 'Web Crypt Technology Pvt. Ltd.',
    title: 'Frontend Developer (Client: Wolters Kluwer)',
    period: 'June 2022 – June 2025',
    location: 'Pune',
    current: false,
    bullets: [
      'Developed HAZOP and What-If analysis modules for a Process Hazard Analysis (PHA) study management SPA.',
      'Engineered a configurable risk matrix and consequence severity scoring UI, cutting manual assessment time by 80–90%.',
      'Built action item tracking and audit trail features for end-to-end regulatory compliance traceability.',
      'Sole owner of daily Azure DevOps CI/CD deployments across dev, staging, and production with zero delays.',
    ],
    stack: [
      'React.js',
      'TypeScript',
      'Redux',
      'JavaScript (ES6+)',
      'REST APIs',
      'Azure DevOps (CI/CD)',
    ],
  },
] as const
