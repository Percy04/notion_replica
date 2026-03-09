import type { NavItem, AgentType, AgentCard, AssistantFeature, BentoCard, Testimonial, PartnerLogo } from '../types'

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Product',
    href: '#',
    hasDropdown: true,
    children: [
      { label: 'AI', description: 'Automate your work with AI', href: '#', icon: '✨' },
      { label: 'Docs', description: 'Simple & powerful docs', href: '#', icon: '📄' },
      { label: 'Wikis', description: 'Centralize your knowledge', href: '#', icon: '📚' },
      { label: 'Projects', description: 'Manage any project', href: '#', icon: '📋' },
    ],
  },
  { label: 'AI', href: '#', hasDropdown: false },
  {
    label: 'Solutions',
    href: '#',
    hasDropdown: true,
    children: [
      { label: 'Engineering', description: 'Ship faster', href: '#', icon: '⚙️' },
      { label: 'Design', description: 'Build beautiful products', href: '#', icon: '🎨' },
      { label: 'Marketing', description: 'Launch campaigns', href: '#', icon: '📣' },
      { label: 'Operations', description: 'Run operations efficiently', href: '#', icon: '🔧' },
    ],
  },
  {
    label: 'Resources',
    href: '#',
    hasDropdown: true,
    children: [
      { label: 'Blog', description: 'Tips, tutorials & news', href: '#', icon: '✍️' },
      { label: 'Guides', description: 'Best practices', href: '#', icon: '📖' },
      { label: 'Templates', description: 'Start fast', href: '#', icon: '🗂️' },
      { label: 'Community', description: 'Connect with others', href: '#', icon: '👥' },
    ],
  },
  { label: 'Enterprise', href: '#', hasDropdown: false },
  { label: 'Pricing', href: '#', hasDropdown: false },
]

export const PARTNER_LOGOS: PartnerLogo[] = [
  { name: 'OpenAI' },
  { name: 'Figma' },
  { name: 'Ramp' },
  { name: 'Cursor' },
  { name: 'Arc' },
  { name: 'LOEWE' },
  { name: 'Lucid' },
  { name: 'Day.ai' },
  { name: 'TOYOTA' },
]

export const AGENT_TYPES: AgentType[] = [
  {
    id: 'qa',
    label: 'Q&A agents',
    icon: '🤖',
    description: 'Answer questions from your team instantly',
  },
  {
    id: 'task',
    label: 'Task routing agents',
    icon: '📋',
    description: 'Route tasks to the right people automatically',
  },
  {
    id: 'reporting',
    label: 'Reporting agents',
    icon: '📊',
    description: 'Generate reports and insights on demand',
  },
  {
    id: 'custom',
    label: 'Create your own',
    icon: '✨',
    description: 'Build custom agents for any workflow',
  },
]

export const AGENT_CARDS: AgentCard[] = [
  {
    id: 'triage',
    icon: '🔔',
    title: 'Triage product feedback',
    description: 'Automatically categorize and prioritize feedback',
    color: '#fefcd5',
  },
  {
    id: 'support',
    icon: '🎧',
    title: 'Resolve support tickets in Slack',
    description: 'Answer questions from your knowledge base',
    color: '#e6f3fe',
  },
  {
    id: 'security',
    icon: '🔒',
    title: 'Respond to security alerts',
    description: 'Monitor and triage security incidents',
    color: '#f5e0dc',
  },
  {
    id: 'reporting',
    icon: '📈',
    title: 'Automate weekly reporting',
    description: 'Generate and distribute reports automatically',
    color: '#f0faf2',
  },
]

export const ASSISTANT_FEATURES: AssistantFeature[] = [
  {
    id: 'tasks',
    title: 'You assign the tasks, Notion Agent does the work.',
    description: 'Delegate entire workflows to Notion AI. It researches, writes, and organizes so you can focus on what matters.',
    bgColor: '#f6f5f4',
    label: 'Notion Agent',
  },
  {
    id: 'search',
    title: 'One search for everything.',
    description: 'Find anything across your entire workspace, web, and connected apps in one unified search.',
    bgColor: '#e6f3fe',
    label: 'Universal Search',
  },
  {
    id: 'notes',
    title: 'Perfect notes, every time.',
    description: 'AI-powered meeting notes that capture action items, decisions, and summaries automatically.',
    bgColor: '#f0faf2',
    label: 'Meeting Notes',
  },
]

export const BENTO_CARDS: BentoCard[] = [
  {
    id: 'simple',
    title: 'Simple and powerful.',
    subtitle: 'Docs & spreadsheets',
    description: 'Write docs and build databases that work together seamlessly.',
    span: 'half',
    bgColor: '#f6f5f4',
  },
  {
    id: 'knowledge',
    title: 'One source of truth for teams and agents.',
    subtitle: 'Company HQ',
    description: 'Keep all your team knowledge organized and accessible.',
    span: 'half',
    bgColor: '#e6f3fe',
    tag: 'Wiki',
  },
  {
    id: 'projects',
    title: 'Help Center Revamp',
    subtitle: 'Projects',
    description: 'Plan and track work with flexible project views.',
    span: 'third',
    bgColor: '#fefcd5',
  },
  {
    id: 'tracker',
    title: 'Launch tracker',
    subtitle: 'Roadmap',
    description: 'Visualize timelines and milestones at a glance.',
    span: 'third',
    bgColor: '#f5e0dc',
  },
  {
    id: 'qa',
    title: 'Final QA',
    subtitle: 'Tasks',
    description: 'Manage tasks with powerful filtering and views.',
    span: 'third',
    bgColor: '#f0faf2',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'openai',
    company: 'OpenAI',
    quote: "There's power in a single platform where you can do all your work. Notion is that single place.",
    author: 'Lilian Weng',
    role: 'VP of Research',
    logoColor: '#000',
    featured: true,
  },
  {
    id: 'perion',
    company: 'Perion',
    quote: 'Notion continues to streamline our processes in a way that has a real impact on our workflow.',
    author: 'Dan Mika',
    role: 'Head of Operations',
    logoColor: '#0050ff',
  },
  {
    id: 'ramp',
    company: 'Ramp',
    quote: 'Many of our products, in many cases, are now being built first by an agent.',
    author: 'Karim Atiyeh',
    role: 'CTO & Co-founder',
    logoColor: '#d4a853',
  },
  {
    id: 'headspace',
    company: 'Headspace',
    quote: "Notion has been one of the best things we've done for the company. It has improved communication and alignment.",
    author: 'Sarah Jones',
    role: 'Chief of Staff',
    logoColor: '#f47a3d',
  },
  {
    id: 'cursor',
    company: 'Cursor',
    quote: 'Impact on our way of working has been incredible.',
    author: 'Michael Truell',
    role: 'Co-founder & CEO',
    logoColor: '#000',
  },
  {
    id: 'vercel',
    company: 'Vercel',
    quote: 'As we scale, Notion has been the backbone of our operations and culture.',
    author: 'Lee Robinson',
    role: 'VP of Product',
    logoColor: '#000',
  },
  {
    id: 'figma',
    company: 'Figma',
    quote: 'Notion keeps us aligned. After a recent reorg, it was instrumental in driving collaboration.',
    author: 'Noah Levin',
    role: 'VP of Design',
    logoColor: '#a259ff',
  },
]

export const REPLACED_TOOLS = [
  { name: 'Google Docs', color: '#4285f4' },
  { name: 'Confluence', color: '#0052cc' },
  { name: 'Asana', color: '#f06a6a' },
  { name: 'Jira', color: '#0052cc' },
  { name: 'Notion AI', color: '#000' },
  { name: 'Slack Docs', color: '#4a154b' },
  { name: 'Airtable', color: '#18bfff' },
  { name: 'Coda', color: '#f46a54' },
  { name: 'Monday', color: '#f6ae2d' },
  { name: 'ClickUp', color: '#7b68ee' },
]
