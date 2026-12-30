import { SiteHeader } from './site-header'
import { SiteFooter } from './site-footer'
import { RichText } from './rich-text'
import { business } from '@/lib/business'

export type LegalSection = { heading: string; paragraphs: string[] }

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Legal</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated: <RichText text={business.legalLastUpdated} />
        </p>
        <div className="mt-8 rounded-2xl border border-dashed border-primary/40 bg-card p-5 text-sm leading-relaxed">
          This is a plain-English template. Highlighted items need your business details, and the document should be
          reviewed by a qualified legal professional before you rely on it.
        </div>
        <p className="mt-10 text-lg leading-relaxed text-pretty">
          <RichText text={intro} />
        </p>
        <div className="mt-10 flex flex-col gap-10">
          {sections.map((s) => (
            <section key={s.heading} className="flex flex-col gap-3">
              <h2 className="font-serif text-2xl">{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="leading-relaxed text-muted-foreground text-pretty">
                  <RichText text={p} />
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
