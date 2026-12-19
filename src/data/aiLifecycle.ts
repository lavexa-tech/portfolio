export const aiLifecycleToolsMobile =
  'ChatGPT • Cursor • Claude Code • Windsurf • Jest • CI/CD'

export const aiLifecycleToolsDesktop =
  'ChatGPT • Cursor • Claude Code • Windsurf • Jest • GitHub Actions • Azure DevOps'

export const aiStrategyCopy = {
  eyebrow: 'AI-Native Development Strategy',
  title: 'Engineering Smarter with AI, Not Just Coding Faster.',
  intro:
    'Rather than treating AI as just a code-generation tool, I incorporate it as an engineering assistant across planning, architecture, implementation, testing, debugging, and documentation.',
  philosophyLabel: 'Engineering Philosophy',
  philosophyQuote:
    'AI accelerates development, but engineering ownership remains with the developer.',
  philosophyDetail:
    'Combining AI-assisted implementation with strong fundamentals, architectural understanding, code reviews, testing, and human validation.',
} as const

export const aiWorkflowCards = [
  {
    label: '01 / PLANNING',
    title: 'Requirement Analysis & Planning',
    points: [
      'Convert business requirements into structured technical tasks.',
      'Identify edge cases, dependencies, and implementation considerations.',
      'Generate development plans and acceptance criteria.',
    ],
  },
  {
    label: '02 / CONTEXT',
    title: 'Architecture & Context Engineering',
    points: [
      'Provide AI coding agents with project conventions and codebase context.',
      'Break complex features into smaller, manageable tasks.',
      'Define reusable patterns and maintain module consistency.',
    ],
  },
  {
    label: '03 / BUILD',
    title: 'AI-Assisted Implementation',
    points: [
      'Use Cursor and Claude Code for feature delivery and exploration.',
      'Generate reusable React components, hooks, services, and API layers.',
      'Accelerate boilerplate while preserving established conventions.',
    ],
  },
  {
    label: '04 / QUALITY',
    title: 'Debugging & Code Quality',
    points: [
      'Investigate errors, unfamiliar code, and subtle edge cases.',
      'Review generated code for maintainability, performance, and security.',
      'Refactor with AI assistance while preserving application behavior.',
    ],
  },
  {
    label: '05 / VERIFY',
    title: 'Testing & Validation',
    points: [
      'Generate unit and integration test scenarios.',
      'Identify missing test cases and boundary conditions.',
      'Validate implementations via automated tests and manual reviews.',
    ],
  },
  {
    label: '06 / SHIP',
    title: 'Delivery & Documentation',
    points: [
      'Accelerate technical documentation and implementation summaries.',
      'Assist with pull request descriptions and review preparation.',
      'Maintain velocity across CI/CD and release workflows.',
    ],
  },
] as const

export const aiLifecycleSteps = [
  { step: 'Step 01', title: 'Requirements & Planning', highlighted: false },
  { step: 'Step 02', title: 'Architecture & Context', highlighted: false },
  { step: 'Step 03', title: 'AI-Assisted Build', highlighted: false },
  { step: 'Step 04', title: 'Debugging & Review', highlighted: false },
  { step: 'Step 05', title: 'Testing & Validation', highlighted: false },
  { step: 'Step 06', title: 'Deploy & Document', highlighted: true },
] as const
