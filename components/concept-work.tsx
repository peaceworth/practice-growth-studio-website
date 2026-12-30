import Image from 'next/image'
import { Info } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { cn } from '@/lib/utils'

const projects = [
  {
    title: 'Stillwater Counseling',
    type: 'Fictional solo practice · Anxiety and life transitions',
    image: '/images/concept-1.png',
    alt: 'Laptop displaying a sage and cream counselling website concept',
    details: [
      [
        'Practice and audience',
        'A single licensed counselor working with adults in their 20s and 30s facing anxiety, burnout, and major life changes. Clients are mostly self-referred and search on Google before reaching out.',
      ],
      [
        'Hypothetical challenge',
        'A template website lists every modality the therapist has trained in but never says who they help. It does not appear for specific local searches, and visitors cannot tell whether the practice is a fit.',
      ],
      [
        'Design direction',
        'Quiet sage and cream palette, generous whitespace, and a headline that names the two specialties up front. A single, consistent "Book a consultation" action appears on every page.',
      ],
      [
        'Proposed SEO strategy',
        'Dedicated service pages for "anxiety therapy" and "life transitions counseling" paired with the city name, a complete Google Business Profile, and consistent name, address, and phone details across key directories.',
      ],
      [
        'Proposed GEO strategy',
        'Plain-language FAQs that answer what sessions cost, who the therapist sees, and how to start. LocalBusiness and Service schema so AI-powered tools can read the practice details accurately.',
      ],
      [
        'Why these decisions',
        'People looking for therapy are often anxious themselves. Naming the specialty early helps them self-select, and a single clear next step lowers the effort of reaching out.',
      ],
    ],
  },
  {
    title: 'Rooted Family Therapy',
    type: 'Fictional two-clinician practice · Couples and families',
    image: '/images/concept-2.png',
    alt: 'Smartphone displaying a calm mobile therapy website concept',
    details: [
      [
        'Practice and audience',
        'Two therapists supporting couples and parents of teenagers. Prospective clients are often searching on their phones in the evening, sometimes with a partner.',
      ],
      [
        'Hypothetical challenge',
        'The current site is slow on mobile and hides fees, insurance or self-pay information, and availability. Prospective clients leave to compare other practices instead of enquiring.',
      ],
      [
        'Design direction',
        'Mobile-first layout with large tap targets, a short hero, and practical information (fees, session length, waitlist status) placed high on the page. Warm, reassuring tone rather than clinical.',
      ],
      [
        'Proposed SEO strategy',
        'Separate pages for couples therapy and family therapy, a parent-friendly FAQ page, and Google Business Profile categories and services aligned with the website wording.',
      ],
      [
        'Proposed GEO strategy',
        'FAQPage structured data and clearly labelled sections for fees, insurance, and who each clinician sees, so the same facts appear consistently wherever the practice is described.',
      ],
      [
        'Why these decisions',
        'Couples and parents decide together and quickly. Answering practical questions up front removes the uncertainty that stops people from making the first call.',
      ],
    ],
  },
  {
    title: 'Evergreen Trauma Collective',
    type: 'Fictional group practice · Trauma-informed care, two locations',
    image: '/images/concept-3.png',
    alt: 'Desktop and tablet displaying a forest green group practice website concept',
    details: [
      [
        'Practice and audience',
        'A group practice of several clinicians offering trauma-informed therapy at two locations plus telehealth. Referrals come from GPs, physicians, and self-referral.',
      ],
      [
        'Hypothetical challenge',
        'Clinician bios, specialties, and addresses are inconsistent across the website and directories, confusing both people and search tools about who works where.',
      ],
      [
        'Design direction',
        'A filterable clinician directory, one page per location, and a calm, low-stimulation visual style with predictable navigation, reflecting trauma-informed principles of safety and choice.',
      ],
      [
        'Proposed SEO strategy',
        'Location pages each targeting their own area, a Google Business Profile per location, individual clinician pages, and a consistency audit of business details across directories.',
      ],
      [
        'Proposed GEO strategy',
        'Organization, LocalBusiness, and Person schema linking clinicians to locations and specialties, so the practice structure is machine-readable and consistent.',
      ],
      [
        'Why these decisions',
        'Group practices are judged on fit with an individual clinician. Making each clinician and location clearly findable helps referrers and clients reach the right person first time.',
      ],
    ],
  },
] as const

export function ConceptWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="bg-card py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="work-title"
          eyebrow="Concept work"
          title="How I would approach three kinds of practices"
          description="Three concept demonstrations showing the strategic thinking behind each project."
        />
        <p className="mt-6 flex max-w-2xl items-start gap-3 rounded-2xl border border-primary/30 bg-background p-4 text-sm leading-relaxed">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            <strong className="font-medium">These are not real client engagements.</strong> The practices are
            fictional, the challenges are hypothetical, and no results, analytics, or testimonials are implied.
          </span>
        </p>

        <ul className="mt-14 flex flex-col gap-20 md:gap-24">
          {projects.map((project, i) => (
            <li key={project.title}>
              <article aria-labelledby={`concept-${i}`} className="flex flex-col gap-10">
                <div className="grid gap-8 md:grid-cols-12 md:items-center md:gap-12">
                  <div
                    className={cn(
                      'relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary md:col-span-7',
                      i % 2 === 1 && 'md:order-last',
                    )}
                  >
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(min-width: 768px) 58vw, 100vw"
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-background/95 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary">
                      Concept demonstration
                    </span>
                  </div>
                  <div className="flex flex-col gap-4 md:col-span-5">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                      Concept {i + 1} of {projects.length}
                    </p>
                    <h3 id={`concept-${i}`} className="font-serif text-3xl md:text-4xl">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground">{project.type}</p>
                    <p className="text-sm leading-relaxed">{project.details[0][1]}</p>
                  </div>
                </div>

                <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                  {project.details.slice(1).map(([label, text]) => (
                    <div key={label} className="flex flex-col gap-2 border-t border-border pt-4">
                      <dt className="text-xs font-medium uppercase tracking-[0.18em] text-primary">{label}</dt>
                      <dd className="text-sm leading-relaxed text-muted-foreground text-pretty">{text}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
