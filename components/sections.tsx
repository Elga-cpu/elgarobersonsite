import { metrics, work, publications, skills } from '@/lib/site-data'
import Link from 'next/link'

function Rule({ id }: { id?: string }) {
  return <div id={id} className="my-16 h-px bg-border" />
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-8 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-primary">
      {children}
    </p>
  )
}

export function Metrics() {
  return (
    <>
      <SectionLabel>Impact by the numbers</SectionLabel>
      <div className="mb-4 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="border-l-2 border-primary pl-5">
            <div className="font-display text-4xl font-bold leading-none tracking-tight text-foreground">
              {m.num}
            </div>
            <div className="mt-2 text-[0.8125rem] leading-snug text-muted-foreground">
              {m.label}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export function Work() {
  return (
    <>
      <Rule id="work" />
      <SectionLabel>Portfolio</SectionLabel>
      <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2">
        {work.map((item) => {
          const isInternal = item.href.startsWith('/')
          const Component = isInternal ? Link : 'a'
          const extraProps = isInternal ? {} : { target: '_blank', rel: 'noopener noreferrer' }
          return (
            <Component
              key={item.title}
              href={item.href}
              {...extraProps}
              className="group block bg-background p-8 no-underline outline-none transition-colors hover:bg-muted focus-visible:bg-muted"
            >
              <div className="mb-3 text-[0.7rem] font-medium uppercase tracking-[0.1em] text-primary">
                {item.tag}
              </div>
              <h3 className="mb-2 font-display text-[1.0625rem] font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </Component>
          )
        })}
      </div>
    </>
  )
}

export function Publications() {
  return (
    <>
      <Rule />
      <SectionLabel>Published work</SectionLabel>
      <div>
        {publications.map((pub) => (
          <a
            key={pub.title}
            href={pub.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between gap-4 border-b border-border-faint py-5 no-underline outline-none transition-colors hover:bg-muted focus-visible:bg-muted"
          >
            <p className="flex-1 text-[0.9375rem] font-medium text-foreground text-pretty transition-colors group-hover:text-primary">
              {pub.title}
            </p>
            <span className="whitespace-nowrap text-[0.8125rem] font-medium text-primary">
              {pub.outlet}
            </span>
          </a>
        ))}
      </div>
    </>
  )
}

export function Skills() {
  return (
    <>
      <Rule id="about" />
      <SectionLabel>Skills</SectionLabel>
      <div className="flex flex-wrap gap-2.5">
        {skills.map((skill) => (
          <span
            key={skill}
            className="border border-border px-4 py-1.5 font-display text-[0.8125rem] text-subtle"
          >
            {skill}
          </span>
        ))}
      </div>
    </>
  )
}
