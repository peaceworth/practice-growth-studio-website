import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { faqs } from '@/lib/site-content'
import { SectionHeading } from './section-heading'

export function Faq() {
  return (
    <section id="faq" className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:px-8 lg:grid-cols-12">
      <SectionHeading
        className="lg:col-span-5"
        eyebrow="FAQ"
        title="Questions therapists often ask"
        description="Still curious? Use the chat in the corner and I will follow up personally."
      />
      <Accordion className="lg:col-span-7">
        {faqs.map((item) => (
          <AccordionItem key={item.q} value={item.q} className="border-border">
            <AccordionTrigger className="py-5 font-serif text-xl font-normal hover:no-underline">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
