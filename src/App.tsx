import { useEffect, useMemo, useState } from 'react'
import {
  ArrowCounterClockwise,
  ArrowLeft,
  CalendarBlank,
  Check,
  CurrencyDollar,
  Flag,
  GlobeHemisphereWest,
  Kanban,
  MagnifyingGlass,
  Plus,
  SquaresFour,
  Users,
  Wallet,
  XCircle,
} from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n'
import {
  SEED_PROJECTS,
  budgetUsed,
  projectProgress,
  type Project,
  type ProjectStatus,
} from './data/projects'

const PROJECTS_KEY = 'project-dash-projects'
const LANG_KEY = 'project-dash-lang'

function loadProjects(): Project[] {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY)
    if (!raw) return SEED_PROJECTS
    const parsed: unknown = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length > 0) return parsed as Project[]
    return SEED_PROJECTS
  } catch {
    return SEED_PROJECTS
  }
}

function saveProjects(projects: Project[]) {
  try {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects))
  } catch {
    // storage unavailable — state still works for this session
  }
}

const AVATAR_COLORS = [
  'bg-indigo-500/25 text-indigo-300',
  'bg-teal-500/25 text-teal-300',
  'bg-amber-500/25 text-amber-300',
  'bg-rose-500/25 text-rose-300',
  'bg-sky-500/25 text-sky-300',
  'bg-emerald-500/25 text-emerald-300',
  'bg-violet-500/25 text-violet-300',
  'bg-orange-500/25 text-orange-300',
]

function avatarColor(name: string): string {
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0
  return AVATAR_COLORS[h % AVATAR_COLORS.length]
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

function parseDate(d: string): number {
  return new Date(`${d}T00:00:00`).getTime()
}

type StatusFilter = 'all' | ProjectStatus
type View = 'dashboard' | 'timeline'

const STATUS_STYLE: Record<ProjectStatus, { badge: string; bar: string; dot: string }> = {
  onTrack: {
    badge: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
    bar: 'bg-emerald-400',
    dot: 'bg-emerald-400',
  },
  atRisk: {
    badge: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
    bar: 'bg-amber-400',
    dot: 'bg-amber-400',
  },
  delayed: {
    badge: 'bg-rose-500/15 text-rose-300 ring-rose-500/30',
    bar: 'bg-rose-400',
    dot: 'bg-rose-400',
  },
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)

  const [projects, setProjects] = useState<Project[]>(loadProjects)
  const [view, setView] = useState<View>('dashboard')
  const [detailId, setDetailId] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [resetArmed, setResetArmed] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')

  // Add-project form state
  const [fName, setFName] = useState('')
  const [fDesc, setFDesc] = useState('')
  const [fStatus, setFStatus] = useState<ProjectStatus>('onTrack')
  const [fBudget, setFBudget] = useState('')
  const [fStart, setFStart] = useState('')
  const [fEnd, setFEnd] = useState('')
  const [fTeam, setFTeam] = useState('')
  const [formError, setFormError] = useState(false)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      // storage unavailable
    }
  }, [lang])

  useEffect(() => {
    saveProjects(projects)
  }, [projects])

  const updateProject = (id: string, fn: (p: Project) => Project) =>
    setProjects((prev) => prev.map((p) => (p.id === id ? fn(p) : p)))

  const toggleTask = (projectId: string, taskId: string) =>
    updateProject(projectId, (p) => ({
      ...p,
      tasks: p.tasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task,
      ),
    }))

  const toggleMilestone = (projectId: string, milestoneId: string) =>
    updateProject(projectId, (p) => ({
      ...p,
      milestones: p.milestones.map((m) =>
        m.id === milestoneId ? { ...m, done: !m.done } : m,
      ),
    }))

  const addTask = (projectId: string) => {
    const title = newTaskTitle.trim()
    if (!title) return
    updateProject(projectId, (p) => ({
      ...p,
      tasks: [
        ...p.tasks,
        {
          id: `${projectId}-t${Date.now()}`,
          title,
          done: false,
          assignee: p.team[0] ?? '',
          due: p.endDate,
        },
      ],
    }))
    setNewTaskTitle('')
  }

  const createProject = () => {
    const budget = Number(fBudget)
    if (!fName.trim() || !Number.isFinite(budget) || budget <= 0 || !fStart || !fEnd) {
      setFormError(true)
      return
    }
    const team = fTeam
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const id = `p-${Date.now()}`
    const project: Project = {
      id,
      name: fName.trim(),
      description: fDesc.trim(),
      status: fStatus,
      budgetTotal: budget,
      budget: [],
      startDate: fStart,
      endDate: fEnd,
      team,
      tasks: [],
      milestones: [],
    }
    setProjects((prev) => [project, ...prev])
    setShowForm(false)
    setFName('')
    setFDesc('')
    setFStatus('onTrack')
    setFBudget('')
    setFStart('')
    setFEnd('')
    setFTeam('')
    setFormError(false)
    setDetailId(id)
  }

  const resetDemo = () => {
    if (!resetArmed) {
      setResetArmed(true)
      return
    }
    setProjects(SEED_PROJECTS)
    setResetArmed(false)
    setDetailId(null)
  }

  // ---- computed stats (all derived from project data) ----
  const totalProjects = projects.length
  const activeProjects = projects.filter((p) => p.status !== 'delayed').length
  const avgProgress =
    totalProjects === 0
      ? 0
      : Math.round(
          projects.reduce((sum, p) => sum + projectProgress(p), 0) / totalProjects,
        )
  const totalBudget = projects.reduce((sum, p) => sum + p.budgetTotal, 0)
  const totalUsed = projects.reduce((sum, p) => sum + budgetUsed(p), 0)
  const budgetPct = totalBudget === 0 ? 0 : Math.round((totalUsed / totalBudget) * 100)
  const statusCounts = useMemo(() => {
    const c: Record<ProjectStatus, number> = { onTrack: 0, atRisk: 0, delayed: 0 }
    for (const p of projects) c[p.status]++
    return c
  }, [projects])

  // ---- shared timeline scale ----
  const timeline = useMemo(() => {
    if (projects.length === 0) return { min: 0, max: 1 }
    const starts = projects.map((p) => parseDate(p.startDate))
    const ends = projects.map((p) => parseDate(p.endDate))
    return { min: Math.min(...starts), max: Math.max(...ends) }
  }, [projects])

  const ganttPos = (p: Project) => {
    const span = timeline.max - timeline.min || 1
    const left = ((parseDate(p.startDate) - timeline.min) / span) * 100
    const width = Math.max(
      2,
      ((parseDate(p.endDate) - parseDate(p.startDate)) / span) * 100,
    )
    return { left: `${left}%`, width: `${width}%` }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects
      .filter((p) => (statusFilter === 'all' ? true : p.status === statusFilter))
      .filter((p) =>
        q === ''
          ? true
          : `${p.name} ${p.description} ${p.team.join(' ')}`.toLowerCase().includes(q),
      )
  }, [projects, statusFilter, query])

  const filtersActive = statusFilter !== 'all' || query.trim() !== ''
  const clearFilters = () => {
    setStatusFilter('all')
    setQuery('')
  }

  const detail = detailId ? projects.find((p) => p.id === detailId) : undefined

  const money = (n: number) =>
    new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(n)

  const fmtDate = (d: string) =>
    new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(`${d}T00:00:00`))

  const today = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  const statusLabel = (s: ProjectStatus) => t(`status.${s}`)

  const chip = (active: boolean) =>
    `rounded-full px-3 py-1.5 text-xs font-semibold transition ${
      active
        ? 'bg-indigo-400 text-zinc-950'
        : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
    }`

  const navItems: { id: View; label: string; icon: typeof SquaresFour }[] = [
    { id: 'dashboard', label: t('nav.dashboard'), icon: SquaresFour },
    { id: 'timeline', label: t('nav.timeline'), icon: CalendarBlank },
  ]

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100">
      <div className="mx-auto flex max-w-7xl">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-e border-zinc-800/80 px-4 py-6 md:flex">
          <div className="flex items-center gap-2.5 px-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-400 text-zinc-950">
              <Kanban size={20} weight="fill" />
            </span>
            <div>
              <p className="text-lg font-extrabold leading-none tracking-tight">{t('app.name')}</p>
              <p className="mt-1 text-[11px] text-zinc-500">{t('app.tagline')}</p>
            </div>
          </div>

          <nav className="mt-8 space-y-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = view === item.id && !detailId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setView(item.id)
                    setDetailId(null)
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-zinc-800 text-zinc-50'
                      : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                  }`}
                >
                  <Icon size={19} weight={active ? 'fill' : 'regular'} />
                  {item.label}
                  {active && <span className="ms-auto h-2 w-2 rounded-full bg-indigo-400" />}
                </button>
              )
            })}
          </nav>

          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-400 px-3 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-indigo-300"
          >
            <Plus size={17} weight="bold" />
            {t('header.newProject')}
          </button>

          <div className="mt-auto space-y-3">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                {t('stats.budgetUsed')}
              </p>
              <p className="mt-1.5 text-lg font-extrabold text-zinc-50">{money(totalUsed)}</p>
              <p className="text-xs text-zinc-500">
                {t('stats.budgetUsedSub')} · {money(totalBudget)}
              </p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-indigo-400 transition-all duration-500"
                  style={{ width: `${budgetPct}%` }}
                />
              </div>
              <p className="mt-2 text-xs font-semibold text-indigo-300">{budgetPct}%</p>
            </div>
            <button
              type="button"
              onClick={resetDemo}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-400 transition hover:border-zinc-600 hover:text-zinc-200"
            >
              <ArrowCounterClockwise size={15} />
              {resetArmed ? t('actions.resetSure') : t('actions.resetDemo')}
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {/* Header */}
          <header className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-zinc-50 sm:text-3xl">
                {t('header.greeting')}
              </h1>
              <p className="mt-1 text-sm text-zinc-400">
                {today} · {t('header.subtitle')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="flex h-10 items-center gap-1.5 rounded-full bg-indigo-400 px-4 text-sm font-bold text-zinc-950 transition hover:bg-indigo-300 md:hidden"
              >
                <Plus size={17} weight="bold" />
                {t('header.newProject')}
              </button>
              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                className="flex h-10 items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-3.5 text-sm font-semibold text-zinc-200 transition hover:border-zinc-600"
              >
                <GlobeHemisphereWest size={17} />
                {lang === 'en' ? 'عربي' : 'English'}
              </button>
            </div>
          </header>

          {detail ? (
            <DetailView
              project={detail}
              t={t}
              lang={lang}
              money={money}
              fmtDate={fmtDate}
              ganttPos={ganttPos}
              statusLabel={statusLabel}
              onBack={() => setDetailId(null)}
              onToggleTask={toggleTask}
              onToggleMilestone={toggleMilestone}
              newTaskTitle={newTaskTitle}
              setNewTaskTitle={setNewTaskTitle}
              onAddTask={() => addTask(detail.id)}
            />
          ) : (
            <>
              {/* Stats row — all values computed live from project data */}
              <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Project statistics">
                <StatCard
                  icon={<Kanban size={14} className="text-indigo-400" />}
                  label={t('stats.totalProjects')}
                  value={String(totalProjects)}
                  sub={`${statusCounts.onTrack} ${t('stats.onTrack')} · ${statusCounts.atRisk} ${t('stats.atRisk')} · ${statusCounts.delayed} ${t('stats.delayed')}`}
                />
                <StatCard
                  icon={<Users size={14} className="text-teal-400" />}
                  label={t('stats.activeProjects')}
                  value={String(activeProjects)}
                  sub={`${totalProjects - activeProjects} ${t('stats.delayed')}`}
                />
                <StatCard
                  icon={<Flag size={14} className="text-amber-400" />}
                  label={t('stats.avgProgress')}
                  value={`${avgProgress}%`}
                  sub=""
                  bar={avgProgress}
                  barClass="bg-amber-400"
                />
                <StatCard
                  icon={<Wallet size={14} className="text-indigo-400" />}
                  label={t('stats.budgetUsed')}
                  value={money(totalUsed)}
                  sub={`${t('stats.budgetUsedSub')} · ${money(totalBudget)}`}
                  bar={budgetPct}
                  barClass="bg-indigo-400"
                />
              </section>

              {view === 'timeline' ? (
                <TimelineView
                  projects={filtered}
                  t={t}
                  fmtDate={fmtDate}
                  ganttPos={ganttPos}
                  statusLabel={statusLabel}
                  onOpen={setDetailId}
                />
              ) : (
                <>
                  {/* Filters */}
                  <section className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="text-base font-bold text-zinc-50">{t('filters.title')}</h2>
                      <p className="text-xs text-zinc-400">
                        {t('filters.showing')} {filtered.length} {t('filters.of')}{' '}
                        {projects.length} {t('filters.projects')}
                      </p>
                    </div>
                    <div className="relative mt-4">
                      <MagnifyingGlass
                        size={17}
                        className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
                      />
                      <label htmlFor="project-search" className="sr-only">
                        {t('filters.searchPlaceholder')}
                      </label>
                      <input
                        id="project-search"
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={t('filters.searchPlaceholder')}
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-950/70 py-2.5 pe-4 ps-10 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/20"
                      />
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label={t('filters.title')}>
                      {(
                        [
                          ['all', t('filters.all')],
                          ['onTrack', t('filters.onTrack')],
                          ['atRisk', t('filters.atRisk')],
                          ['delayed', t('filters.delayed')],
                        ] as [StatusFilter, string][]
                      ).map(([id, label]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setStatusFilter(id)}
                          aria-pressed={statusFilter === id}
                          className={chip(statusFilter === id)}
                        >
                          {label}
                          {id !== 'all' && ` (${statusCounts[id as ProjectStatus]})`}
                        </button>
                      ))}
                      {filtersActive && (
                        <button
                          type="button"
                          onClick={clearFilters}
                          className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/10"
                        >
                          <XCircle size={15} />
                          {t('filters.clear')}
                        </button>
                      )}
                    </div>
                  </section>

                  {/* Project cards */}
                  <div className="mt-4 grid gap-4 lg:grid-cols-2">
                    {filtered.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-zinc-700 bg-zinc-900/40 p-10 text-center lg:col-span-2">
                        <p className="text-base font-semibold text-zinc-100">{t('empty.title')}</p>
                        <p className="mt-1 text-sm text-zinc-400">{t('empty.body')}</p>
                        <button
                          type="button"
                          onClick={clearFilters}
                          className="mt-4 rounded-full bg-indigo-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-indigo-300"
                        >
                          {t('empty.clear')}
                        </button>
                      </div>
                    ) : (
                      filtered.map((p) => (
                        <ProjectCard
                          key={p.id}
                          project={p}
                          t={t}
                          money={money}
                          fmtDate={fmtDate}
                          ganttPos={ganttPos}
                          statusLabel={statusLabel}
                          onOpen={() => setDetailId(p.id)}
                        />
                      ))
                    )}
                  </div>
                </>
              )}
            </>
          )}

          <footer className="mt-10 border-t border-zinc-800/80 pt-5 pb-2 text-center">
            <p className="text-xs text-zinc-500">{t('footer.demo')}</p>
            <p className="mt-1 text-xs text-zinc-600">{t('footer.madeWith')}</p>
          </footer>
        </main>
      </div>

      {showForm && (
        <AddProjectModal
          t={t}
          fName={fName}
          setFName={setFName}
          fDesc={fDesc}
          setFDesc={setFDesc}
          fStatus={fStatus}
          setFStatus={setFStatus}
          fBudget={fBudget}
          setFBudget={setFBudget}
          fStart={fStart}
          setFStart={setFStart}
          fEnd={fEnd}
          setFEnd={setFEnd}
          fTeam={fTeam}
          setFTeam={setFTeam}
          formError={formError}
          onCreate={createProject}
          onClose={() => {
            setShowForm(false)
            setFormError(false)
          }}
        />
      )}
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  sub,
  bar,
  barClass,
}: {
  icon: React.ReactNode
  label: string
  value: string
  sub: string
  bar?: number
  barClass?: string
}) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        {icon}
        {label}
      </p>
      <p className="mt-3 text-3xl font-extrabold leading-none text-zinc-50">{value}</p>
      {bar !== undefined && (
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-800">
          <div
            className={`h-full rounded-full transition-all duration-500 ${barClass ?? 'bg-indigo-400'}`}
            style={{ width: `${bar}%` }}
          />
        </div>
      )}
      {sub && <p className="mt-2.5 text-xs text-zinc-500">{sub}</p>}
    </div>
  )
}

function StatusBadge({ status, label }: { status: ProjectStatus; label: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${STATUS_STYLE[status].badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${STATUS_STYLE[status].dot}`} />
      {label}
    </span>
  )
}

function TeamAvatars({ team, size = 'md' }: { team: string[]; size?: 'md' | 'sm' }) {
  const cls =
    size === 'sm'
      ? 'h-7 w-7 text-[10px]'
      : 'h-8 w-8 text-xs'
  return (
    <span className="flex items-center">
      {team.slice(0, 4).map((name, i) => (
        <span
          key={name}
          title={name}
          className={`flex ${cls} items-center justify-center rounded-full font-bold ring-2 ring-zinc-900 ${avatarColor(name)} ${i > 0 ? '-ms-2' : ''}`}
        >
          {initials(name)}
        </span>
      ))}
      {team.length > 4 && (
        <span className={`-ms-2 flex ${cls} items-center justify-center rounded-full bg-zinc-700 font-bold text-zinc-200 ring-2 ring-zinc-900`}>
          +{team.length - 4}
        </span>
      )}
    </span>
  )
}

function GanttBar({
  project,
  ganttPos,
}: {
  project: Project
  ganttPos: (p: Project) => { left: string; width: string }
}) {
  const pos = ganttPos(project)
  return (
    <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
      <div
        className={`absolute top-0 h-full rounded-full ${STATUS_STYLE[project.status].bar}`}
        style={{ left: pos.left, width: pos.width }}
      />
    </div>
  )
}

function ProjectCard({
  project,
  t,
  money,
  fmtDate,
  ganttPos,
  statusLabel,
  onOpen,
}: {
  project: Project
  t: (path: string) => string
  money: (n: number) => string
  fmtDate: (d: string) => string
  ganttPos: (p: Project) => { left: string; width: string }
  statusLabel: (s: ProjectStatus) => string
  onOpen: () => void
}) {
  const progress = projectProgress(project)
  const used = budgetUsed(project)
  const usedPct =
    project.budgetTotal === 0 ? 0 : Math.round((used / project.budgetTotal) * 100)
  const doneTasks = project.tasks.filter((task) => task.done).length
  const doneMilestones = project.milestones.filter((m) => m.done).length
  return (
    <article className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 transition hover:border-zinc-700">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold text-zinc-50">{project.name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-zinc-400">{project.description}</p>
        </div>
        <StatusBadge status={project.status} label={statusLabel(project.status)} />
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-zinc-400">{t('card.progress')}</span>
          <span className="font-bold text-zinc-100">
            {progress}% · {doneTasks}/{project.tasks.length} {t('card.tasksDone')}
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-800">
          <div
            className={`h-full rounded-full transition-all duration-500 ${STATUS_STYLE[project.status].bar}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 font-semibold text-zinc-400">
            <CurrencyDollar size={14} className="text-indigo-400" />
            {t('card.budget')}
          </span>
          <span className="font-bold text-zinc-100">
            {money(used)} / {money(project.budgetTotal)}
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-indigo-400 transition-all duration-500"
            style={{ width: `${Math.min(100, usedPct)}%` }}
          />
        </div>
      </div>

      <div className="mt-4">
        <GanttBar project={project} ganttPos={ganttPos} />
        <div className="mt-1.5 flex items-center justify-between text-[11px] text-zinc-500">
          <span>
            {t('card.start')}: {fmtDate(project.startDate)}
          </span>
          <span>
            {t('card.end')}: {fmtDate(project.endDate)}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-zinc-800/80 pt-4">
        <div className="flex items-center gap-2.5">
          <TeamAvatars team={project.team} />
          <span className="text-xs text-zinc-400">
            {doneMilestones}/{project.milestones.length} {t('card.milestones')}
          </span>
        </div>
        <button
          type="button"
          onClick={onOpen}
          className="rounded-full bg-zinc-800 px-3.5 py-1.5 text-xs font-semibold text-zinc-100 transition hover:bg-zinc-700"
        >
          {t('card.viewDetails')}
        </button>
      </div>
    </article>
  )
}

function TimelineView({
  projects,
  t,
  fmtDate,
  ganttPos,
  statusLabel,
  onOpen,
}: {
  projects: Project[]
  t: (path: string) => string
  fmtDate: (d: string) => string
  ganttPos: (p: Project) => { left: string; width: string }
  statusLabel: (s: ProjectStatus) => string
  onOpen: (id: string) => void
}) {
  return (
    <section className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
      <h2 className="text-base font-bold text-zinc-50">{t('timeline.title')}</h2>
      <p className="mt-0.5 text-xs text-zinc-500">{t('timeline.subtitle')}</p>
      <div className="mt-5 space-y-4">
        {projects.map((p) => {
          const progress = projectProgress(p)
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onOpen(p.id)}
              className="block w-full rounded-xl px-2 py-2 text-start transition hover:bg-zinc-800/60"
            >
              <span className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-zinc-50">{p.name}</span>
                <span className="flex items-center gap-3">
                  <StatusBadge status={p.status} label={statusLabel(p.status)} />
                  <span className="text-xs font-semibold text-zinc-300">{progress}%</span>
                </span>
              </span>
              <span className="mt-2 block">
                <GanttBar project={p} ganttPos={ganttPos} />
              </span>
              <span className="mt-1.5 flex items-center justify-between text-[11px] text-zinc-500">
                <span>
                  {t('timeline.start')}: {fmtDate(p.startDate)}
                </span>
                <span>
                  {t('timeline.end')}: {fmtDate(p.endDate)}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

function DetailView({
  project,
  t,
  lang,
  money,
  fmtDate,
  ganttPos,
  statusLabel,
  onBack,
  onToggleTask,
  onToggleMilestone,
  newTaskTitle,
  setNewTaskTitle,
  onAddTask,
}: {
  project: Project
  t: (path: string) => string
  lang: Lang
  money: (n: number) => string
  fmtDate: (d: string) => string
  ganttPos: (p: Project) => { left: string; width: string }
  statusLabel: (s: ProjectStatus) => string
  onBack: () => void
  onToggleTask: (projectId: string, taskId: string) => void
  onToggleMilestone: (projectId: string, milestoneId: string) => void
  newTaskTitle: string
  setNewTaskTitle: (v: string) => void
  onAddTask: () => void
}) {
  const progress = projectProgress(project)
  const used = budgetUsed(project)
  const usedPct =
    project.budgetTotal === 0 ? 0 : Math.round((used / project.budgetTotal) * 100)
  const doneTasks = project.tasks.filter((task) => task.done).length
  const doneMilestones = project.milestones.filter((m) => m.done).length
  const maxSlice = Math.max(1, ...project.budget.map((s) => s.used))

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-sm font-semibold text-zinc-200 transition hover:border-zinc-600"
      >
        <ArrowLeft size={16} />
        {t('detail.back')}
      </button>

      <div className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-zinc-50 sm:text-2xl">
              {project.name}
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-zinc-400">{project.description}</p>
          </div>
          <StatusBadge status={project.status} label={statusLabel(project.status)} />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-xl bg-zinc-950/60 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              {t('card.progress')}
            </p>
            <p className="mt-1.5 text-2xl font-extrabold text-zinc-50">{progress}%</p>
            <p className="mt-1 text-xs text-zinc-500">
              {doneTasks}/{project.tasks.length} {t('card.tasksDone')} · {doneMilestones}/
              {project.milestones.length} {t('card.milestones')}
            </p>
          </div>
          <div className="rounded-xl bg-zinc-950/60 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              {t('card.budget')}
            </p>
            <p className="mt-1.5 text-2xl font-extrabold text-zinc-50">{money(used)}</p>
            <p className="mt-1 text-xs text-zinc-500">
              {t('detail.budgetUsedOf')} {money(project.budgetTotal)} · {usedPct}%{' '}
              {t('detail.spent')} · {money(project.budgetTotal - used)} {t('detail.remaining')}
            </p>
          </div>
          <div className="rounded-xl bg-zinc-950/60 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              {t('timeline.start')}
            </p>
            <p className="mt-1.5 text-lg font-extrabold text-zinc-50">
              {fmtDate(project.startDate)}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              {t('timeline.end')}: {fmtDate(project.endDate)}
            </p>
          </div>
          <div className="rounded-xl bg-zinc-950/60 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              {t('detail.team')}
            </p>
            <div className="mt-2.5">
              <TeamAvatars team={project.team} />
            </div>
            <p className="mt-1.5 text-xs text-zinc-500">{project.team.join(', ')}</p>
          </div>
        </div>

        <div className="mt-5">
          <GanttBar project={project} ganttPos={ganttPos} />
          <div className="mt-1.5 flex items-center justify-between text-[11px] text-zinc-500">
            <span>
              {t('card.start')}: {fmtDate(project.startDate)}
            </span>
            <span>
              {t('card.end')}: {fmtDate(project.endDate)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {/* Tasks */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
          <h3 className="text-base font-bold text-zinc-50">
            {t('detail.tasks')} ({doneTasks}/{project.tasks.length})
          </h3>
          {project.tasks.length === 0 ? (
            <p className="mt-3 text-sm text-zinc-400">{t('detail.noTasks')}</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {project.tasks.map((task) => (
                <li key={task.id}>
                  <button
                    type="button"
                    onClick={() => onToggleTask(project.id, task.id)}
                    aria-pressed={task.done}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-start transition ${
                      task.done
                        ? 'border-zinc-800 bg-zinc-950/50'
                        : 'border-zinc-800 bg-zinc-950/30 hover:border-zinc-700'
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                        task.done
                          ? 'border-emerald-400 bg-emerald-400 text-zinc-950'
                          : 'border-zinc-600 text-transparent'
                      }`}
                    >
                      <Check size={13} weight="bold" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block truncate text-sm font-medium ${
                          task.done ? 'text-zinc-500 line-through' : 'text-zinc-100'
                        }`}
                      >
                        {task.title}
                      </span>
                      <span className="block text-xs text-zinc-500">
                        {task.assignee} · {fmtDate(task.due)}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4 flex gap-2">
            <label htmlFor="new-task" className="sr-only">
              {t('detail.taskPlaceholder')}
            </label>
            <input
              id="new-task"
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onAddTask()
              }}
              placeholder={t('detail.taskPlaceholder')}
              className="min-w-0 flex-1 rounded-xl border border-zinc-700 bg-zinc-950/70 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/20"
            />
            <button
              type="button"
              onClick={onAddTask}
              disabled={!newTaskTitle.trim()}
              className="flex shrink-0 items-center gap-1.5 rounded-xl bg-indigo-400 px-3.5 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-indigo-300 disabled:opacity-40"
            >
              <Plus size={16} weight="bold" />
              {t('detail.addTask')}
            </button>
          </div>
        </section>

        <div className="space-y-4">
          {/* Milestones */}
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
            <h3 className="text-base font-bold text-zinc-50">
              {t('detail.milestones')} ({doneMilestones}/{project.milestones.length})
            </h3>
            {project.milestones.length === 0 ? (
              <p className="mt-3 text-sm text-zinc-400">{t('detail.noTasks')}</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {project.milestones.map((m) => (
                  <li key={m.id}>
                    <button
                      type="button"
                      onClick={() => onToggleMilestone(project.id, m.id)}
                      aria-pressed={m.done}
                      className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-start transition ${
                        m.done
                          ? 'border-zinc-800 bg-zinc-950/50'
                          : 'border-zinc-800 bg-zinc-950/30 hover:border-zinc-700'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                          m.done
                            ? 'border-amber-400 bg-amber-400 text-zinc-950'
                            : 'border-zinc-600 text-transparent'
                        }`}
                      >
                        <Check size={13} weight="bold" />
                      </span>
                      <Flag size={16} className={m.done ? 'text-amber-400' : 'text-zinc-500'} />
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block truncate text-sm font-medium ${
                            m.done ? 'text-zinc-500 line-through' : 'text-zinc-100'
                          }`}
                        >
                          {m.title}
                        </span>
                        <span className="block text-xs text-zinc-500">{fmtDate(m.date)}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-3 text-xs text-zinc-500">
              {t('detail.markDone')}: {t('card.progress')} {progress}%
            </p>
          </section>

          {/* Budget breakdown */}
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
            <h3 className="text-base font-bold text-zinc-50">{t('detail.budgetBreakdown')}</h3>
            {project.budget.length === 0 ? (
              <p className="mt-3 text-sm text-zinc-400">
                {money(0)} {t('detail.budgetUsedOf')} {money(project.budgetTotal)}
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {project.budget.map((s) => (
                  <li key={s.label}>
                    <span className="flex items-center justify-between text-sm">
                      <span className="font-medium text-zinc-200">{s.label}</span>
                      <span className="font-semibold text-zinc-100">{money(s.used)}</span>
                    </span>
                    <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-zinc-800">
                      <span
                        className="block h-full rounded-full bg-indigo-400/80"
                        style={{ width: `${Math.round((s.used / maxSlice) * 100)}%` }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 border-t border-zinc-800/80 pt-3 text-sm text-zinc-400">
              {t('detail.spent')}: <span className="font-bold text-zinc-100">{money(used)}</span>{' '}
              · {t('detail.remaining')}:{' '}
              <span className="font-bold text-zinc-100">
                {money(project.budgetTotal - used)}
              </span>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

function AddProjectModal({
  t,
  fName,
  setFName,
  fDesc,
  setFDesc,
  fStatus,
  setFStatus,
  fBudget,
  setFBudget,
  fStart,
  setFStart,
  fEnd,
  setFEnd,
  fTeam,
  setFTeam,
  formError,
  onCreate,
  onClose,
}: {
  t: (path: string) => string
  fName: string
  setFName: (v: string) => void
  fDesc: string
  setFDesc: (v: string) => void
  fStatus: ProjectStatus
  setFStatus: (v: ProjectStatus) => void
  fBudget: string
  setFBudget: (v: string) => void
  fStart: string
  setFStart: (v: string) => void
  fEnd: string
  setFEnd: (v: string) => void
  fTeam: string
  setFTeam: (v: string) => void
  formError: boolean
  onCreate: () => void
  onClose: () => void
}) {
  const inputCls =
    'w-full rounded-xl border border-zinc-700 bg-zinc-950/70 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/20'
  const labelCls = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400'
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-zinc-950/80 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={t('form.title')}
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-900 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-extrabold text-zinc-50">{t('form.title')}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100"
          >
            <XCircle size={20} />
          </button>
        </div>

        {formError && (
          <p className="mt-3 rounded-xl bg-rose-500/10 px-3.5 py-2.5 text-sm font-medium text-rose-300 ring-1 ring-inset ring-rose-500/30">
            {t('form.required')}
          </p>
        )}

        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor="f-name" className={labelCls}>
              {t('form.name')}
            </label>
            <input
              id="f-name"
              type="text"
              value={fName}
              onChange={(e) => setFName(e.target.value)}
              placeholder={t('form.namePlaceholder')}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="f-desc" className={labelCls}>
              {t('form.description')}
            </label>
            <textarea
              id="f-desc"
              value={fDesc}
              onChange={(e) => setFDesc(e.target.value)}
              placeholder={t('form.descriptionPlaceholder')}
              rows={2}
              className={`${inputCls} resize-none`}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="f-status" className={labelCls}>
                {t('form.status')}
              </label>
              <select
                id="f-status"
                value={fStatus}
                onChange={(e) => setFStatus(e.target.value as ProjectStatus)}
                className={`${inputCls} appearance-none`}
              >
                <option value="onTrack">{t('status.onTrack')}</option>
                <option value="atRisk">{t('status.atRisk')}</option>
                <option value="delayed">{t('status.delayed')}</option>
              </select>
            </div>
            <div>
              <label htmlFor="f-budget" className={labelCls}>
                {t('form.budgetTotal')}
              </label>
              <input
                id="f-budget"
                type="number"
                min={0}
                value={fBudget}
                onChange={(e) => setFBudget(e.target.value)}
                placeholder={t('form.budgetPlaceholder')}
                className={inputCls}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="f-start" className={labelCls}>
                {t('form.startDate')}
              </label>
              <input
                id="f-start"
                type="date"
                value={fStart}
                onChange={(e) => setFStart(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="f-end" className={labelCls}>
                {t('form.endDate')}
              </label>
              <input
                id="f-end"
                type="date"
                value={fEnd}
                onChange={(e) => setFEnd(e.target.value)}
                className={inputCls}
              />
            </div>
          </div>
          <div>
            <label htmlFor="f-team" className={labelCls}>
              {t('form.team')}
            </label>
            <input
              id="f-team"
              type="text"
              value={fTeam}
              onChange={(e) => setFTeam(e.target.value)}
              placeholder={t('form.teamPlaceholder')}
              className={inputCls}
            />
            <p className="mt-1.5 text-xs text-zinc-500">{t('form.teamHint')}</p>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCreate}
            className="flex-1 rounded-xl bg-indigo-400 px-4 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-indigo-300"
          >
            {t('form.create')}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-zinc-700 px-4 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-zinc-500"
          >
            {t('form.cancel')}
          </button>
        </div>
      </div>
    </div>
  )
}
