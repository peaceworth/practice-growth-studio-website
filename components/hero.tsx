import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 pt-12 md:px-8 md:pt-20 lg:grid-cols-12 lg:items-center lg:gap-12">
      <div className="flex flex-col gap-7 lg:col-span-7">
        <p className="rise text-xs font-medium uppercase tracking-[0.2em] text-primary">
          Digital growth consultancy for private practices
        </p>
        <h1 className="rise font-serif text-4xl leading-[1.08] tracking-tight text-balance [animation-delay:80ms] md:text-5xl lg:text-6xl">
          A specialised growth consultancy for therapists who want to be{' '}
          <em className="text-primary">found, trusted, and booked.</em>
        </h1>
        <p className="rise max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty [animation-delay:160ms]">
          I design calm, credible websites for private practices, then handle the local SEO and GEO branding that
          helps the right clients find you on Google and in AI-powered answers, so you can stay focused on the
          people in your room.
        </p>
        <div className="rise flex flex-col gap-4 [animation-delay:240ms]">
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Book a Free Call
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full border border-input px-7 py-3.5 text-sm font-medium transition-colors hover:bg-card"
            >
              View concept work
            </a>
          </div>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            Currently accepting 3 new practices per month
          </p>
        </div>
      </div>

      <div className="rise relative lg:col-span-5 [animation-delay:200ms]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]">
          <Image
            src="/images/hero-office.png"
            alt="A sunlit therapy room with two linen armchairs and sage green walls"
            fill
            priority
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-border bg-background/95 p-5 shadow-sm backdrop-blur sm:left-auto sm:right-6 sm:max-w-xs">
          <p className="font-serif text-lg leading-snug">One specialist. One focus: therapy practices.</p>
          <p className="mt-2 text-sm text-muted-foreground">Website, Google, and AI visibility, handled for you.</p>
        </div>
      </div>
    </section>
  )
}
