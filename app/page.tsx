import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { ConceptWork } from '@/components/concept-work'
import { Services } from '@/components/services'
import { Packages } from '@/components/packages'
import { Process } from '@/components/process'
import { About } from '@/components/about'
import { Faq } from '@/components/faq'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'
import { FaqChatbot } from '@/components/faq-chatbot'
import { StructuredData } from '@/components/structured-data'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ConceptWork />
        <Services />
        <Packages />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <FaqChatbot />
      <StructuredData />
    </>
  )
}
