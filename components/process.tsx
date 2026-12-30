import { SectionHeading } from './section-heading'

const steps = [
  {
    title: 'Discovery call',
    timing: 'Free, 30 minutes',
    body: 'We talk through your specialties, ideal clients, location, and goals. I will tell you honestly whether I am the right fit.',
    deliverable: 'A short written recommendation and fixed quote.',
  },
  {
    title: 'Strategy & content',
    timing: 'Week 1',
    body: 'I map your pages around how clients actually search, plan local keywords and GEO structure, and gather your content.',
    deliverable: 'Sitemap, keyword map, and content outline.',
  },
  {
    title: 'Design & build',
    timing: 'Weeks 2 to 3',
    body: 'You review a calm, on-brand design and give feedback. I then build a fast, accessible, mobile-first site.',
    deliverable: 'Design preview, two revision rounds, staging link.',
  },
  {
    title: 'Launch & grow',
    timing: 'Week 4, then ongoing',
    body: 'I launch your site and align your Google Business Profile. With Growth + Care, I keep improving visibility each month.',
    deliverable: 'Live site, walkthrough video, monthly summaries.',
  },
]

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHeading
        eyebrow="Process"
        title="A clear path from first call to launch"
        description="Every step has a defined deliverable, so you always know what is happening and what comes next."
      />
      <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {steps.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-4 border-t border-primary/40 pt-6">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-serif text-lg italic text-primary">Step {i + 1}</span>
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{step.timing}</span>
            </div>
            <h3 className="font-serif text-2xl">{step.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{step.body}</p>
            <p className="mt-auto text-sm leading-relaxed">
              <span className="font-medium text-primary">You receive: </span>
              {step.deliverable}
            </p>
          </li>
        ))}
      </ol>
      <div className="mt-14 rounded-2xl bg-secondary p-6 md:p-8">
        <p className="font-serif text-xl leading-snug text-balance md:text-2xl">
          An honest expectation: SEO typically takes 3 to 6 months to show meaningful movement.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          No one can guarantee Google rankings or AI recommendations, and I will never promise them. What I can
          promise is careful, transparent work and clear monthly reporting on what I have done and what has changed.
        </p>
      </div>
    </section>
  )
}
