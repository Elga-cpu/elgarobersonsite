import Link from 'next/link'

interface WorkLayoutProps {
  tag: string
  title: string
  children: React.ReactNode
}

export function WorkLayout({ tag, title, children }: WorkLayoutProps) {
  return (
    <div className="mx-auto max-w-3xl px-6 sm:px-8">
      <nav className="flex items-center justify-between border-b border-border py-8">
        <Link href="/" className="font-display text-lg font-bold tracking-tight text-foreground hover:text-primary transition-colors">
          Elga Roberson
        </Link>
        <Link href="/#work" className="text-sm text-muted-foreground transition-colors hover:text-primary">
          Back to Portfolio
        </Link>
      </nav>
      <article className="py-16 sm:py-24">
        <p className="mb-4 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-primary">
          {tag}
        </p>
        <h1 className="mb-10 font-display text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.1] tracking-tight text-foreground text-balance">
          {title}
        </h1>
        <div className="prose-custom">
          {children}
        </div>
      </article>
      <footer className="border-t border-border-faint py-6 text-center text-[0.8125rem] text-muted-foreground/70">
        &copy; 2026 Elga Roberson &middot; Sacramento, CA &middot; Open to remote
      </footer>
    </div>
  )
}
