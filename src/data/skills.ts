export type SkillChip = {
  label: string
  emphasized?: boolean
}

export type SkillDomain = {
  icon: string
  title: string
  chips?: SkillChip[]
  tools?: { name: string; detail: string }[]
}

export const skillDomains: SkillDomain[] = [
  {
    icon: 'code',
    title: 'Frontend Engineering',
    chips: [
      { label: 'React.js' },
      { label: 'Next.js' },
      { label: 'TypeScript' },
      { label: 'JavaScript (ES6+)' },
      { label: 'Redux & Thunk' },
      { label: 'React Query' },
      { label: 'HTML5 & CSS3' },
    ],
  },
  {
    icon: 'database',
    title: 'Backend Engineering',
    chips: [
      { label: 'Node.js' },
      { label: 'NestJS' },
      { label: 'Express.js' },
      { label: 'REST APIs' },
      { label: 'PostgreSQL' },
      { label: 'MySQL & PL/SQL' },
      { label: 'Firebase' },
    ],
  },
  {
    icon: 'sparkles',
    title: 'AI-Native Development',
    chips: [
      { label: 'AI-Assisted Engineering', emphasized: true },
      { label: 'Prompt Engineering', emphasized: true },
      { label: 'Context Engineering', emphasized: true },
      { label: 'AI Code Generation' },
      { label: 'AI-Assisted Debugging' },
      { label: 'Automated Reviews' },
      { label: 'AI-Powered Testing' },
      { label: 'LLM Integration' },
    ],
  },
  {
    icon: 'bot',
    title: 'AI Development Tools',
    tools: [
      { name: 'Cursor', detail: 'AI-powered IDE & agentic workflows' },
      { name: 'Claude Code', detail: 'Codebase exploration, debugging & refactoring' },
      { name: 'Windsurf', detail: 'AI-native IDE & agentic development' },
      { name: 'ChatGPT', detail: 'Technical research & architecture planning' },
    ],
  },
  {
    icon: 'sync',
    title: 'State & API Integration',
    chips: [
      { label: 'Redux' },
      { label: 'React Query' },
      { label: 'Axios' },
      { label: 'REST APIs' },
      { label: 'Async JavaScript' },
    ],
  },
  {
    icon: 'testing',
    title: 'Testing & Quality',
    chips: [
      { label: 'Jest' },
      { label: 'Unit Testing' },
      { label: 'Integration Testing' },
      { label: 'SonarQube' },
      { label: 'Black Duck' },
    ],
  },
  {
    icon: 'security',
    title: 'Security & Accessibility',
    chips: [
      { label: 'AES-256 Encryption', emphasized: true },
      { label: 'CSP', emphasized: true },
      { label: 'Security Headers', emphasized: true },
      { label: 'WCAG 2.1 AA', emphasized: true },
    ],
  },
  {
    icon: 'terminal',
    title: 'DevOps & Tooling',
    chips: [
      { label: 'GitHub Actions' },
      { label: 'Azure DevOps' },
      { label: 'LaunchDarkly' },
      { label: 'Git & Jira' },
    ],
  },
  {
    icon: 'fundamentals',
    title: 'Engineering Fundamentals',
    chips: [
      { label: 'OOP' },
      { label: 'DSA' },
      { label: 'System Design' },
      { label: 'SDLC' },
      { label: 'Agile / Scrum' },
    ],
  },
]
