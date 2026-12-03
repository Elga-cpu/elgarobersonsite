import { PORTFOLIO_URL, EMAIL, SUBSTACK_URL } from '@/lib/site-data'

export function Hero() {
  return (
    <section className="py-16 sm:py-24">
      <p className="mb-6 text-xs font-medium uppercase tracking-[0.12em] text-primary">
        Creative Operations &middot; Original Work &middot; Manufactured Longing
      </p>
      <h1 className="mb-8 font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-balance">
        300 writers.
        <br />
        52 stories a year.
        <br />
        <span className="text-primary">One point of view.</span>
      </h1>
      <p className="mb-10 max-w-xl text-[1.0625rem] leading-relaxed text-subtle text-pretty">
        I run creative operations at scale and write the work that proves it. For six years I managed
        a 300 person writer organization shipping original content to{' '}
        <strong className="font-medium text-foreground">millions of monthly viewers</strong> on the
        number one interactive storytelling platform (100M+ downloads). I built the systems, set the
        editorial standard, and kept 52 stories a year moving from pitch to publish.{' '}
        <strong className="font-medium text-foreground">Published writer</strong> with bylines in
        AskMen and film review featured on IMDB.
      </p>
      <div className="flex flex-col gap-4 sm:flex-row">
        <a
          href="/Elga_Roberson_Resume.pdf"
          download
          className="inline-block bg-primary px-7 py-3 text-center font-display text-sm font-bold tracking-wide text-primary-foreground transition-colors hover:brightness-110"
        >
          Download Resume
        </a>
        <a
          href={SUBSTACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border border-border px-7 py-3 text-center font-display text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          Read Manufactured Longing
        </a>
        <a
          href={`mailto:${EMAIL}`}
          className="inline-block border border-border px-7 py-3 text-center font-display text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          Get in Touch
        </a>
      </div>
    </section>
  )
}
