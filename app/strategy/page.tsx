import type { Metadata } from 'next'
import { SiteNav } from '@/components/site-nav'

export const metadata: Metadata = {
  title: 'Applied Strategy and Innovation | Elga Roberson',
  description: 'Independent tools and systems built to solve real operational, narrative, and AI enablement challenges.',
}

const primary = [
  {
    name: 'FORGE',
    subtitle: 'Enterprise Operations',
    desc: 'Coordinate complex workflows, resources and delivery priorities.',
    href: 'https://elga-cpu.github.io/forge/',
    accent: '#c8922a',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mb-4 h-6 w-6">
        <path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>
      </svg>
    ),
  },
  {
    name: 'SIGNAL',
    subtitle: 'Narrative Intelligence',
    desc: 'Build consistent messaging and scalable editorial systems.',
    href: 'https://elga-cpu.github.io/signal/',
    accent: '#8bd5b5',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mb-4 h-6 w-6">
        <circle cx="12" cy="12" r="2"/>
        <path d="M7 7a7 7 0 0 0 0 10M17 7a7 7 0 0 1 0 10M4 4a11 11 0 0 0 0 16M20 4a11 11 0 0 1 0 16"/>
      </svg>
    ),
  },
  {
    name: 'RELAY',
    subtitle: 'AI Enablement',
    desc: 'Design AI assisted workflows with human oversight and measurable value.',
    href: 'https://elga-cpu.github.io/relay/',
    accent: '#b9a9ff',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mb-4 h-6 w-6">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
        <path d="M10 6h7v8M6 10v7h8"/>
      </svg>
    ),
  },
]

const secondary = [
  {
    name: 'VECTOR',
    subtitle: 'Strategic Execution',
    desc: 'Connect organizational objectives to accountable initiatives.',
    href: 'https://elga-cpu.github.io/vector/',
    accent: '#8ed8ff',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mb-4 h-5 w-5">
        <circle cx="12" cy="12" r="9"/>
        <circle cx="12" cy="12" r="5"/>
        <circle cx="12" cy="12" r="1"/>
      </svg>
    ),
  },
  {
    name: 'SENTINEL',
    subtitle: 'Risk and Resilience',
    desc: 'Explore coordinated responses to operational disruption.',
    href: 'https://elga-cpu.github.io/sentinel/',
    accent: '#ffb56b',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mb-4 h-5 w-5">
        <path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6zM8 12l3 3 5-6"/>
      </svg>
    ),
  },
  {
    name: 'BRANCHLINE',
    subtitle: 'Interactive Narrative',
    desc: 'Explore branching storytelling and narrative production systems.',
    href: 'https://elga-cpu.github.io/branchline/',
    accent: '#d7a6dc',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mb-4 h-5 w-5">
        <circle cx="6" cy="5" r="2"/>
        <circle cx="6" cy="19" r="2"/>
        <circle cx="18" cy="5" r="2"/>
        <path d="M6 7v10M18 7c0 7-12 3-12 10"/>
      </svg>
    ),
  },
]

function ProjectCard({ project, compact }: { project: typeof primary[0]; compact?: boolean }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex flex-col items-start rounded-lg border border-[#2a2a2a] transition-colors hover:border-primary/40 ${
        compact ? 'bg-transparent p-4' : 'bg-[#141414] p-5'
      }`}
      style={{ '--card-accent': project.accent } as React.CSSProperties}
    >
      <span style={{ color: project.accent }}>{project.icon}</span>
      <h3
        className="mb-1 font-display text-lg font-bold tracking-widest"
        style={{ color: project.accent }}
      >
        {project.name}
      </h3>
      <p className="mb-2 text-sm font-semibold text-foreground">{project.subtitle}</p>
      <p className="mb-5 text-sm leading-relaxed text-subtle">{project.desc}</p>
      <span
        className="mt-auto text-[13px] font-semibold transition-colors group-hover:underline"
        style={{ color: project.accent }}
      >
        Explore project &rarr;
      </span>
    </a>
  )
}

export default function StrategyPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-4">
      <SiteNav />

      <div className="pb-24 pt-20">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
          Selected projects / 2026
        </p>
        <h1 className="mb-3 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
          Applied Strategy and Innovation
        </h1>
        <p className="mb-10 max-w-[680px] text-[0.9375rem] leading-relaxed text-subtle">
          Translating complex business challenges into functional systems across operations,
          narrative strategy and AI enablement. Each tool is a working prototype built to
          demonstrate how I think about and solve real problems.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {primary.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>

        <div className="mt-10">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Additional explorations
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {secondary.map((p) => (
              <ProjectCard key={p.name} project={p} compact />
            ))}
          </div>
        </div>

        <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
          Independent, AI assisted portfolio prototypes. Business scenarios and metrics are
          illustrative, not client results.
        </p>
      </div>
    </div>
  )
}
