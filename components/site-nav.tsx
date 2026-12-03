import Link from 'next/link'
import { SUBSTACK_URL } from '@/lib/site-data'

export function SiteNav() {
  return (
    <nav className="flex items-center justify-between border-b border-border py-8">
      <Link href="/" className="font-display text-lg font-bold tracking-tight text-foreground no-underline">
        Elga Roberson
      </Link>
      <div className="flex gap-4 sm:gap-8">
        {[
          { href: '/#work', label: 'Work' },
          { href: '/strategy', label: 'Strategy' },
          { href: SUBSTACK_URL, label: 'Writing', external: true },
          { href: '/#about', label: 'About' },
          { href: '/#contact', label: 'Contact' },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
