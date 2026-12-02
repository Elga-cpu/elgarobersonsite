import { EMAIL, LINKEDIN_URL, SUBSTACK_URL } from '@/lib/site-data'

export function Contact() {
  return (
    <>
      <div id="contact" className="my-16 h-px bg-border" />
      <section className="py-12 text-center">
        <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-foreground">
          Let&apos;s work together.
        </h2>
        <p className="mb-8 text-[0.9375rem] text-muted-foreground">
          Open to roles in production, content, narrative, and AI strategy.
        </p>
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
