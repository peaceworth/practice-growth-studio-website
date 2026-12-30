import { Check, Minus } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { RichText } from './rich-text'
import { cn } from '@/lib/utils'

/*
 * Any [bracketed] value is an unconfirmed business decision and renders as a highlighted placeholder.
 * Replace it with the final term (and remove the brackets) before launch.
 */
const packages = [
  {
    name: 'Website Launch',
    price: '$850',
    cadence: 'one-time',
    summary: 'A custom, mobile-first website for your practice, launched in about four weeks.',
    term: 'Fixed scope, agreed in writing before work begins.',
    included: [
      'Up to [5] custom-designed pages',
      '[2] rounds of design revisions',
      'Copy guidance and editing for your specialties',
      'On-page local SEO setup and sitemap submission',
      'Google Business Profile review and alignment',
      'Foundational schema markup for GEO',
      'Contact or booking link integration',
      'Launch, plus a walkthrough of your site',
    ],
    excluded: [
      'Domain and hosting fees',
      'Ongoing SEO or monthly updates',
      'Writing all copy from scratch',
      'Professional photography',
      'EHR or clinical intake setup',
    ],
    featured: false,
  },
  {
    name: 'Growth + Care',
    price: '$350',
    cadence: '/month',
    summary: 'Ongoing website care, local SEO, and GEO, handled for you.',
    term: 'Minimum 3 months, then month-to-month.',
    included: [
      'Website maintenance, updates, and backups',
      'Up to [2 hours / 4 requests] of content edits per month',
      'Ongoing local SEO improvements',
      'Google Business Profile updates',
      'GEO content and schema updates',
      '[Monthly] plain-English summary of work completed',
    ],
    excluded: [
      'Guaranteed rankings, AI mentions, or enquiries',
      'Full redesigns or new websites',
      'Paid ads or social media management',
      'Domain and hosting fees',
    ],
    featured: true,
  },
]

const comparison: { label: string; launch: string; care: string }[] = [
  { label: 'Price', launch: '$850 one-time', care: '$350/month' },
  { label: 'Pages included', launch: 'Up to [5] pages', care: 'Edits to existing pages; new pages quoted separately' },
  { label: 'Revision rounds', launch: '[2] rounds of design revisions', care: 'Not applicable (ongoing edits)' },
  {
    label: 'Website maintenance',
    launch: 'Fixes to launch defects for [30] days after launch',
    care: 'Software updates, security monitoring, and backups',
  },
  {
    label: 'Hosting and domain',
    launch: 'Not included. Registered in your name and billed by the provider (approx. [$X/month])',
    care: 'Not included. I oversee your hosting account; fees are paid by you to the provider',
  },
  { label: 'Monthly content updates', launch: 'None', care: 'Up to [2 hours / 4 requests] per month' },
  {
    label: 'SEO deliverables',
    launch: 'Keyword and page plan, on-page SEO, sitemap, Google Business Profile review',
    care: 'Ongoing on-page improvements, listing consistency checks, Google Business Profile updates',
  },
  {
    label: 'GEO deliverables',
    launch: 'Foundational schema markup, structured FAQ, consistent business details',
    care: 'Schema and FAQ updates as services change, periodic consistency review',
  },
  { label: 'Reporting', launch: 'Launch handover summary', care: '[Monthly] plain-English summary' },
  {
    label: 'Cancellation',
    launch: 'Fixed project. [Deposit and refund terms]',
    care: '3-month minimum, then cancel with [30 days] written notice',
  },
]

export function Packages() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="bg-card py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="packages-title"
          eyebrow="Packages"
          title="Clear scope, honest pricing"
          description="Know exactly what you are getting, and what you are not, before any work begins."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {packages.map((pkg) => {
            const muted = pkg.featured ? 'text-primary-foreground/80' : 'text-muted-foreground'
            return (
              <article
                key={pkg.name}
                aria-labelledby={`pkg-${pkg.cadence}`}
                className={cn(
                  'flex flex-col gap-8 rounded-3xl border p-8 md:p-10',
                  pkg.featured ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-background',
                )}
              >
                <div className="flex flex-col gap-3">
                  <h3 id={`pkg-${pkg.cadence}`} className="font-serif text-3xl">
                    {pkg.name}
                  </h3>
                  <p className={cn('leading-relaxed', muted)}>{pkg.summary}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="flex items-baseline gap-2">
                    <span className="font-serif text-6xl tracking-tight">{pkg.price}</span>
                    <span className={muted}>{pkg.cadence}</span>
                  </p>
                  <p className={cn('text-sm font-medium', pkg.featured ? 'text-primary-foreground' : 'text-primary')}>
                    {pkg.term}
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <p className={cn('text-xs font-medium uppercase tracking-[0.18em]', muted)}>What&apos;s included</p>
                  <ul className="flex flex-col gap-2.5">
                    {pkg.included.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        <span className="text-sm leading-relaxed">
                          <RichText text={f} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={cn(
                    'flex flex-col gap-3 border-t pt-6',
                    pkg.featured ? 'border-primary-foreground/20' : 'border-border',
                  )}
                >
                  <p className={cn('text-xs font-medium uppercase tracking-[0.18em]', muted)}>Not included</p>
                  <ul className="flex flex-col gap-2.5">
                    {pkg.excluded.map((f) => (
                      <li key={f} className={cn('flex items-start gap-3', muted)}>
                        <Minus className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        <span className="text-sm leading-relaxed">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className={cn(
                    'mt-auto inline-flex justify-center rounded-full px-6 py-3.5 text-center text-sm font-medium transition-opacity hover:opacity-90',
                    pkg.featured ? 'bg-background text-foreground' : 'bg-primary text-primary-foreground',
                  )}
                >
                  Book a Free Call about {pkg.name}
                </a>
              </article>
            )
          })}
        </div>

        <div className="mt-20 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h3 className="font-serif text-3xl">Compare the packages</h3>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Highlighted values are still being finalised and will be confirmed in your written proposal.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-border bg-background">
            <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
              <caption className="sr-only">Comparison of Website Launch and Growth + Care packages</caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="w-1/4 p-4 font-medium text-muted-foreground md:p-5">
                    <span className="sr-only">Feature</span>
                  </th>
                  <th scope="col" className="p-4 font-serif text-xl font-normal md:p-5">
                    Website Launch
                  </th>
                  <th scope="col" className="bg-secondary p-4 font-serif text-xl font-normal md:p-5">
                    Growth + Care
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label} className="border-b border-border last:border-0">
                    <th scope="row" className="p-4 align-top font-medium md:p-5">
                      {row.label}
                    </th>
                    <td className="p-4 align-top leading-relaxed text-muted-foreground md:p-5">
                      <RichText text={row.launch} />
                    </td>
                    <td className="bg-secondary/60 p-4 align-top leading-relaxed text-muted-foreground md:p-5">
                      <RichText text={row.care} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Larger practices or extra pages are quoted separately before any work begins. Growth + Care can follow a
            Website Launch, or be added to an existing site if it is in good shape.
          </p>
        </div>
      </div>
    </section>
  )
}
