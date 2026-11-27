export type ProjectStatus = 'onTrack' | 'atRisk' | 'delayed'

export interface Task {
  id: string
  title: string
  done: boolean
  assignee: string
  due: string
}

export interface Milestone {
  id: string
  title: string
  date: string
  done: boolean
}

export interface BudgetSlice {
  label: string
  used: number
}

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  budgetTotal: number
  budget: BudgetSlice[]
  startDate: string
  endDate: string
  team: string[]
  tasks: Task[]
  milestones: Milestone[]
}

/** Progress is always computed from the project's own tasks + milestones — never hard-coded. */
export function projectProgress(p: Project): number {
  const total = p.tasks.length + p.milestones.length
  if (total === 0) return 0
  const done =
    p.tasks.filter((t) => t.done).length + p.milestones.filter((m) => m.done).length
  return Math.round((done / total) * 100)
}

export function budgetUsed(p: Project): number {
  return p.budget.reduce((sum, s) => sum + s.used, 0)
}

export const SEED_PROJECTS: Project[] = [
  {
    id: 'aurora',
    name: 'Aurora Website Redesign',
    description: 'Full redesign of the company marketing site with a new design system and faster pages.',
    status: 'onTrack',
    budgetTotal: 48000,
    budget: [
      { label: 'Design', used: 9200 },
      { label: 'Development', used: 18400 },
      { label: 'Marketing', used: 3600 },
      { label: 'Operations', used: 2100 },
    ],
    startDate: '2026-10-19',
    endDate: '2027-01-30',
    team: ['Sara Haddad', 'Omar Nasser', 'Lina Farouk', 'Karim Adel'],
    tasks: [
      { id: 'aurora-t1', title: 'Audit current site and analytics', done: true, assignee: 'Sara Haddad', due: '2026-10-30' },
      { id: 'aurora-t2', title: 'Design system foundations', done: true, assignee: 'Lina Farouk', due: '2026-11-13' },
      { id: 'aurora-t3', title: 'Homepage and landing templates', done: true, assignee: 'Lina Farouk', due: '2026-11-27' },
      { id: 'aurora-t4', title: 'Build pages in React', done: true, assignee: 'Omar Nasser', due: '2026-12-18' },
      { id: 'aurora-t5', title: 'Content migration and SEO checks', done: false, assignee: 'Sara Haddad', due: '2027-01-09' },
      { id: 'aurora-t6', title: 'Performance pass and launch', done: false, assignee: 'Karim Adel', due: '2027-01-30' },
    ],
    milestones: [
      { id: 'aurora-m1', title: 'Design approved', date: '2026-11-20', done: true },
      { id: 'aurora-m2', title: 'Beta site live', date: '2026-12-19', done: true },
      { id: 'aurora-m3', title: 'Public launch', date: '2027-01-30', done: false },
    ],
  },
  {
    id: 'nimbus',
    name: 'Nimbus Mobile App',
    description: 'Cross-platform mobile app for field teams with offline sync and push alerts.',
    status: 'atRisk',
    budgetTotal: 75000,
    budget: [
      { label: 'Design', used: 7800 },
      { label: 'Development', used: 30100 },
      { label: 'Marketing', used: 2400 },
      { label: 'Operations', used: 1800 },
    ],
    startDate: '2026-11-02',
    endDate: '2027-03-15',
    team: ['Maya Chen', 'Jonas Weber', 'Omar Nasser'],
    tasks: [
      { id: 'nimbus-t1', title: 'User flows and wireframes', done: true, assignee: 'Maya Chen', due: '2026-11-20' },
      { id: 'nimbus-t2', title: 'API contract with backend team', done: true, assignee: 'Jonas Weber', due: '2026-12-04' },
      { id: 'nimbus-t3', title: 'Offline sync engine', done: true, assignee: 'Jonas Weber', due: '2027-01-16' },
      { id: 'nimbus-t4', title: 'Push notification service', done: false, assignee: 'Omar Nasser', due: '2027-01-30' },
      { id: 'nimbus-t5', title: 'App store screenshots and listing', done: false, assignee: 'Maya Chen', due: '2027-02-13' },
      { id: 'nimbus-t6', title: 'Beta test with 50 field users', done: false, assignee: 'Jonas Weber', due: '2027-02-27' },
      { id: 'nimbus-t7', title: 'Store submission', done: false, assignee: 'Omar Nasser', due: '2027-03-15' },
    ],
    milestones: [
      { id: 'nimbus-m1', title: 'Prototype reviewed', date: '2026-12-05', done: true },
      { id: 'nimbus-m2', title: 'Sync engine working', date: '2027-01-16', done: false },
      { id: 'nimbus-m3', title: 'Beta release', date: '2027-02-27', done: false },
      { id: 'nimbus-m4', title: 'Store launch', date: '2027-03-15', done: false },
    ],
  },
  {
    id: 'atlas',
    name: 'Atlas CRM Migration',
    description: 'Move customer data from the legacy CRM to the new platform without losing history.',
    status: 'delayed',
    budgetTotal: 62000,
    budget: [
      { label: 'Design', used: 1200 },
      { label: 'Development', used: 24500 },
      { label: 'Operations', used: 6900 },
    ],
    startDate: '2026-09-28',
    endDate: '2026-12-18',
    team: ['Elena Ruiz', 'Karim Adel', 'Tom Becker'],
    tasks: [
      { id: 'atlas-t1', title: 'Map legacy fields to new schema', done: true, assignee: 'Elena Ruiz', due: '2026-10-16' },
      { id: 'atlas-t2', title: 'Export and clean customer records', done: true, assignee: 'Tom Becker', due: '2026-10-30' },
      { id: 'atlas-t3', title: 'Build import pipeline', done: false, assignee: 'Karim Adel', due: '2026-11-20' },
      { id: 'atlas-t4', title: 'Validate data with sales team', done: false, assignee: 'Elena Ruiz', due: '2026-12-04' },
      { id: 'atlas-t5', title: 'Cut over and retire legacy CRM', done: false, assignee: 'Tom Becker', due: '2026-12-18' },
    ],
    milestones: [
      { id: 'atlas-m1', title: 'Schema mapping signed off', date: '2026-10-16', done: true },
      { id: 'atlas-m2', title: 'Trial import passed', date: '2026-11-27', done: false },
      { id: 'atlas-m3', title: 'Go-live', date: '2026-12-18', done: false },
    ],
  },
  {
    id: 'lumen',
    name: 'Lumen Brand Launch',
    description: 'New brand identity, launch campaign, and press kit for the spring product line.',
    status: 'onTrack',
    budgetTotal: 35000,
    budget: [
      { label: 'Design', used: 8600 },
      { label: 'Marketing', used: 12400 },
      { label: 'Operations', used: 1500 },
    ],
    startDate: '2026-11-16',
    endDate: '2027-02-27',
    team: ['Lina Farouk', 'Sara Haddad', 'Zoe Park'],
    tasks: [
      { id: 'lumen-t1', title: 'Brand workshops and moodboards', done: true, assignee: 'Lina Farouk', due: '2026-11-27' },
      { id: 'lumen-t2', title: 'Logo and visual identity', done: true, assignee: 'Lina Farouk', due: '2026-12-11' },
      { id: 'lumen-t3', title: 'Launch campaign assets', done: true, assignee: 'Zoe Park', due: '2027-01-08' },
      { id: 'lumen-t4', title: 'Press kit and media list', done: true, assignee: 'Sara Haddad', due: '2027-01-22' },
      { id: 'lumen-t5', title: 'Launch event', done: false, assignee: 'Zoe Park', due: '2027-02-27' },
    ],
    milestones: [
      { id: 'lumen-m1', title: 'Identity approved', date: '2026-12-11', done: true },
      { id: 'lumen-m2', title: 'Campaign live', date: '2027-02-27', done: true },
    ],
  },
  {
    id: 'vertex',
    name: 'Vertex Data Platform',
    description: 'Central analytics platform unifying product, sales, and support data into one warehouse.',
    status: 'onTrack',
    budgetTotal: 98000,
    budget: [
      { label: 'Design', used: 3400 },
      { label: 'Development', used: 41200 },
      { label: 'Operations', used: 9800 },
    ],
    startDate: '2026-10-05',
    endDate: '2027-04-30',
    team: ['Jonas Weber', 'Maya Chen', 'Elena Ruiz', 'Tom Becker', 'Omar Nasser'],
    tasks: [
      { id: 'vertex-t1', title: 'Warehouse architecture review', done: true, assignee: 'Jonas Weber', due: '2026-10-23' },
      { id: 'vertex-t2', title: 'Product events pipeline', done: true, assignee: 'Maya Chen', due: '2026-11-13' },
      { id: 'vertex-t3', title: 'Sales data connector', done: true, assignee: 'Elena Ruiz', due: '2026-12-04' },
      { id: 'vertex-t4', title: 'Support ticket sync', done: true, assignee: 'Tom Becker', due: '2027-01-09' },
      { id: 'vertex-t5', title: 'Dashboard templates', done: true, assignee: 'Omar Nasser', due: '2027-02-06' },
      { id: 'vertex-t6', title: 'Access controls and audit log', done: false, assignee: 'Jonas Weber', due: '2027-03-06' },
      { id: 'vertex-t7', title: 'Team training sessions', done: false, assignee: 'Elena Ruiz', due: '2027-04-03' },
      { id: 'vertex-t8', title: 'Full rollout', done: false, assignee: 'Maya Chen', due: '2027-04-30' },
    ],
    milestones: [
      { id: 'vertex-m1', title: 'Warehouse live', date: '2026-11-13', done: true },
      { id: 'vertex-m2', title: 'First dashboards shipped', date: '2027-02-06', done: true },
      { id: 'vertex-m3', title: 'Security review passed', date: '2027-03-06', done: false },
      { id: 'vertex-m4', title: 'Company-wide rollout', date: '2027-04-30', done: false },
    ],
  },
  {
    id: 'halo',
    name: 'Halo Customer Portal',
    description: 'Self-service portal where customers track orders, open tickets, and manage billing.',
    status: 'atRisk',
    budgetTotal: 41000,
    budget: [
      { label: 'Design', used: 4200 },
      { label: 'Development', used: 15800 },
      { label: 'Marketing', used: 1100 },
    ],
    startDate: '2026-11-23',
    endDate: '2027-02-13',
    team: ['Zoe Park', 'Karim Adel'],
    tasks: [
      { id: 'halo-t1', title: 'Portal information architecture', done: true, assignee: 'Zoe Park', due: '2026-12-04' },
      { id: 'halo-t2', title: 'Account and billing screens', done: false, assignee: 'Karim Adel', due: '2026-12-18' },
      { id: 'halo-t3', title: 'Ticket history view', done: false, assignee: 'Karim Adel', due: '2027-01-16' },
      { id: 'halo-t4', title: 'Launch and help docs', done: false, assignee: 'Zoe Park', due: '2027-02-13' },
    ],
    milestones: [
      { id: 'halo-m1', title: 'Designs approved', date: '2026-12-11', done: false },
      { id: 'halo-m2', title: 'Beta with 20 customers', date: '2027-01-23', done: false },
      { id: 'halo-m3', title: 'Public launch', date: '2027-02-13', done: false },
    ],
  },
]
