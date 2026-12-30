import { LayoutTemplate, MapPin, Sparkles, HeartHandshake, Check, CircleDashed } from 'lucide-react'
import { SectionHeading } from './section-heading'

const services = [
  {
    icon: LayoutTemplate,
    title: 'Website Design',
    included: [
      'Custom, mobile-first design',
      'Specialty and service pages',
      'Copy guidance in your voice',
      'Booking or contact integration',
    ],
    outcome: 'A site that explains who you help and makes reaching out feel easy, so enquiries arrive better matched.',
  },
  {
    icon: MapPin,
    title: 'Local SEO',
    included: [
      'Local keyword and page plan',
      'Google Business Profile optimisation',
      'Directory and listing consistency',
      'On-page technical SEO',
    ],
    outcome: 'Clearer visibility when people nearby search for your specialty, built steadily over months, not overnight.',
  },
  {
    icon: Sparkles,
    title: 'GEO (AI search readiness)',
    included: [
      'Structured, clearly organised content',
      'Relevant schema markup',
      'Consistent business and service details',
      'Question-led FAQ content',
    ],
    outcome: 'Accurate, well-organised information that AI-powered search tools can find and read about your practice.',
  },
  {
    icon: HeartHandshake,
    title: 'Monthly Care',
    included: [
      'Updates, backups, and security',
      'Agreed content and page edits',
      'Ongoing SEO and GEO improvements',
      'Plain-English summary of work done',
    ],
    outcome: 'Your website, Google presence, and AI readiness stay current while you focus on your clients.',
  },
]

const geoActivities = [
  {
    title: 'Structured website content',
    body: 'Each service, specialty, and location gets its own clearly headed page, so information is easy for people and machines to locate.',
  },
  {
    title: 'Relevant schema markup',
    body: 'LocalBusiness, Service, FAQPage, and Person structured data that labels who you are, what you offer, and where.',
  },
  {
    title: 'Clear business information',
    body: 'Name, address, phone, fees, session formats, and who you see stated plainly and kept consistent across your site and listings.',
  },
  {
    title: 'Content organised for AI search',
    body: 'Question-and-answer content written in the language clients use, so AI-powered search systems can match it to real questions.',
  },
  {
    title: 'Accessible, discoverable information',
    body: 'Semantic HTML, fast pages, descriptive links, and a sitemap so nothing important is hidden behind images or scripts.',
  },
]

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHeading
        id="services-title"
        eyebrow="Services"
        title="What I handle, and what it changes for you"
        description="Each service is designed around one question: what does this make easier for your practice?"
      />
      <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
        {services.map(({ icon: Icon, title, included, outcome }) => (
          <li key={title} className="flex flex-col gap-6 bg-background p-8 md:p-10">
            <div className="flex items-center gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-2xl">{title}</h3>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Included</p>
              <ul className="flex flex-col gap-2">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <Check className="mt-1 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto flex flex-col gap-1.5 rounded-xl bg-secondary p-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">The outcome for you</p>
              <p className="leading-relaxed text-pretty">{outcome}</p>
            </div>
          </li>
        ))}
      </ul>

      <div id="geo" className="mt-20 grid gap-10 rounded-3xl bg-card p-8 md:p-12 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">GEO, explained</p>
          <h3 className="font-serif text-3xl leading-tight text-balance md:text-4xl">
            What generative engine optimisation actually involves
          </h3>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            GEO prepares your practice information for AI-powered search, such as AI overviews and chat-based
            assistants. It is practical, careful work on your website and listings, not a shortcut.
          </p>
        </div>
        <ol className="flex flex-col gap-5 lg:col-span-7">
          {geoActivities.map((a) => (
            <li key={a.title} className="flex flex-col gap-1 border-t border-border pt-4">
              <h4 className="font-serif text-xl">{a.title}</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">{a.body}</p>
            </li>
          ))}
        </ol>

        <div className="grid gap-4 md:grid-cols-2 lg:col-span-12">
          <div className="flex flex-col gap-3 rounded-2xl bg-background p-6">
            <p className="flex items-center gap-2 text-sm font-medium">
              <Check className="size-4 text-primary" aria-hidden="true" />
              Measurable deliverables I control
            </p>
            <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
              <li>Schema markup added and validated</li>
              <li>Service, location, and FAQ pages published</li>
              <li>Business details matched across site and listings</li>
              <li>Sitemap submitted and pages indexable</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-primary/40 p-6">
            <p className="flex items-center gap-2 text-sm font-medium">
              <CircleDashed className="size-4 text-primary" aria-hidden="true" />
              Outcomes that depend on external platforms
            </p>
            <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
              <li>Whether ChatGPT, Gemini, or other AI tools mention or cite you</li>
              <li>Search rankings and AI overview placement</li>
              <li>Search volume and enquiry numbers</li>
            </ul>
            <p className="text-xs leading-relaxed text-muted-foreground">
              These are never guaranteed. The work improves how clearly your information can be understood; each
              platform decides what it shows.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
