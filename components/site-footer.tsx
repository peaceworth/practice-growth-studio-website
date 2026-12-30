import { navLinks } from '@/lib/site-content'
import { business, isPlaceholder } from '@/lib/business'

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="flex flex-col gap-3 md:col-span-5">
          <p className="font-serif text-3xl">Practice Growth Studio</p>
          <p className="max-w-sm leading-relaxed text-background/70">
            Website design, local SEO, and GEO for therapists and private practices in the US and UK.
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-background/60">Explore</p>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-background/80">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-background">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-4 md:col-span-4">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-background/60">Contact</p>
          <ul className="flex flex-col gap-2.5 text-sm text-background/80">
            <li>
              {isPlaceholder(business.email) ? (
                <span className="border-b border-dashed border-background/50">{business.email}</span>
              ) : (
                <a href={`mailto:${business.email}`} className="hover:text-background">
                  {business.email}
                </a>
              )}
            </li>
            <li>
              <a href="/#contact" className="hover:text-background">
                Enquiry form
              </a>
            </li>
            <li>
              <a href="/privacy" className="hover:text-background">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms" className="hover:text-background">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-background/15 px-5 py-6 text-xs leading-relaxed text-background/60 md:flex-row md:justify-between md:px-8">
        <p>&copy; {new Date().getFullYear()} Practice Growth Studio. All portfolio projects are fictional concept demonstrations.</p>
        <p>Please do not send confidential client or patient information through this website.</p>
      </div>
    </footer>
  )
}
