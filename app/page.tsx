import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { Metrics, Work, Publications, Bluntbit, About, Skills } from '@/components/sections'
import { Contact } from '@/components/contact'

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-6 sm:px-8">
      <SiteNav />
      <main>
        <Hero />
        <div className="h-px bg-border" />
        <div className="pt-16">
          <Metrics />
        </div>
        <Publications />
        <Work />
        <Bluntbit />
        <About />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-border-faint py-6 text-center text-[0.8125rem] text-muted-foreground/70">
        &copy; 2026 Elga Roberson &middot; Sacramento, CA &middot; Open to remote
      </footer>
    </div>
  )
}
