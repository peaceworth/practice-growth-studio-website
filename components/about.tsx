import Image from 'next/image'
import { UserRound } from 'lucide-react'
import { business } from '@/lib/business'
import { RichText } from './rich-text'

const story = [
  {
    title: 'Why the studio exists',
    body: '[Add your story: what led you to start Practice Growth Studio, and why you chose to focus only on therapists and private practices.]',
  },
  {
    title: 'The challenge therapists face online',
    body: 'Many therapists are excellent clinicians who were never trained in marketing. Websites are often built from generic templates that list every modality but never say who the therapist helps. Business details drift out of date across Google, directories, and the website. Ethical guidelines also rule out the hype-driven tactics most agencies rely on. The result is a practice that is hard to find and hard to trust online.',
  },
  {
    title: 'The approach',
    body: 'Start with who you help and how people actually search for that kind of support. Then build a calm, clear website around it, make sure your business details are accurate everywhere, and structure the content so search engines and AI-powered tools can understand it. Everything is explained in plain English, and you own every asset.',
  },
]

const commitments = [
  {
    title: 'Thoughtful',
    body: 'Work is shaped around your specialties, your ideal clients, and your professional obligations. No templates passed off as strategy.',
  },
  {
    title: 'Ethical',
    body: 'No pressure tactics, exaggerated claims, fake reviews, or guaranteed rankings. Copy respects the ethical codes therapists work under.',
  },
  {
    title: 'Sustainable',
    body: 'Growth built on accurate information and useful content that compounds over time, not on short-term tricks that platforms later penalise.',
  },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-secondary py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <figure className="flex flex-col gap-4 lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-card">
              {business.founderPhoto ? (
                <Image
                  src={business.founderPhoto}
                  alt={`Portrait of ${business.founderName}, founder of Practice Growth Studio`}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex size-full flex-col items-center justify-center gap-3 border-2 border-dashed border-primary/30 p-6 text-center text-primary">
                  <UserRound className="size-12" aria-hidden="true" />
                  <span className="text-sm font-medium">Founder photo placeholder</span>
                  <span className="text-xs text-muted-foreground">Set founderPhoto in lib/business.ts</span>
                </div>
              )}
            </div>
            <figcaption className="flex flex-col">
              <span className="font-serif text-xl">
                <RichText text={business.founderName} />
              </span>
              <span className="text-sm text-muted-foreground">{business.founderRole}</span>
            </figcaption>
          </figure>

          <div className="flex flex-col gap-8 lg:col-span-7">
            <div className="flex flex-col gap-5">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">About</p>
              <h2 id="about-title" className="font-serif text-4xl leading-tight tracking-tight text-balance md:text-5xl">
                Behind Practice Growth Studio
              </h2>
              <p className="text-lg leading-relaxed text-pretty">
                I&apos;m <RichText text={business.founderName} />, the founder of Practice Growth Studio, a specialised
                consultancy helping private practice therapists in the US and UK become easier to find and easier to
                trust online.
              </p>
              <p className="leading-relaxed text-muted-foreground text-pretty">
                <RichText text="[Add a short, factual introduction: your background, relevant experience, and where you are based. Only include qualifications you actually hold.]" />
              </p>
            </div>

            <dl className="flex flex-col gap-6">
              {story.map((item) => (
                <div key={item.title} className="flex flex-col gap-2 border-t border-primary/25 pt-5">
                  <dt className="font-serif text-2xl">{item.title}</dt>
                  <dd className="leading-relaxed text-muted-foreground text-pretty">
                    <RichText text={item.body} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-2xl md:text-3xl">A commitment to thoughtful, ethical, sustainable growth</h3>
          <ul className="grid gap-4 md:grid-cols-3">
            {commitments.map((c) => (
              <li key={c.title} className="flex flex-col gap-2 rounded-2xl bg-background p-6">
                <h4 className="font-serif text-xl text-primary">{c.title}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
