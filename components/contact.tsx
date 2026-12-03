import { EMAIL, LINKEDIN_URL, SUBSTACK_URL } from '@/lib/site-data'

export function Contact() {
  return (
    <>
      <div id="contact" className="my-16 h-px bg-border" />
      <section className="py-12 text-center">
        <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-foreground">
          Let&apos;s work together.
        </h2>
        <p className="mb-2 text-[0.9375rem] text-muted-foreground">
          Open to roles in production, content, narrative, and AI strategy.
        </p>
        <p className="mb-8 text-xs font-medium uppercase tracking-[0.1em] text-primary">
          Senior Producer &middot; Content Operations &middot; AI Workflow Strategist
        </p>
        <div className="mb-8">
          <a
            href="/Elga_Roberson_Resume.pdf"
            download
            className="inline-block bg-primary px-7 py-3 text-center font-display text-sm font-bold tracking-wide text-primary-foreground transition-colors hover:brightness-110"
          >
            Download Resume
          </a>
        </div>
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
          <a href={`mailto:${EMAIL}`} className="text-sm font-medium text-primary hover:underline">
            {EMAIL}
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary hover:underline">
            LinkedIn
          </a>
          <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary hover:underline">
            Writing
          </a>
        </div>
      </section>
    </>
  )
}
