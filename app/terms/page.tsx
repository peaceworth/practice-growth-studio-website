import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'
import { business } from '@/lib/business'

export const metadata: Metadata = {
  title: 'Terms of Service | Practice Growth Studio',
  description: 'The terms that apply to using the Practice Growth Studio website and engaging its services.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={`These terms apply to your use of this website and to services provided by ${business.name}, operated by ${business.legalEntity}. Each client project is also covered by a written proposal or agreement, which takes priority if the two differ.`}
      sections={[
        {
          heading: 'Website content',
          paragraphs: [
            'Information on this website is general and provided for guidance. It is not legal, clinical, or regulatory advice.',
            'All portfolio projects shown are fictional concept demonstrations. They are not real client engagements and do not represent achieved results.',
          ],
        },
        {
          heading: 'Services and pricing',
          paragraphs: [
            'Website Launch is $850 one-time. Growth + Care is $350 per month with a 3-month minimum term, then month-to-month. The exact scope, deliverables, and timeline are confirmed in writing before work begins.',
            'Payment terms: [deposit percentage, invoice schedule, and accepted payment methods]. Prices are in US dollars; [state how UK clients are invoiced and whether VAT applies].',
          ],
        },
        {
          heading: 'Cancellation',
          paragraphs: [
            'Website Launch: [cancellation and refund terms, e.g. deposit non-refundable once design begins].',
            'Growth + Care: after the 3-month minimum, either party may cancel with [30 days] written notice.',
          ],
        },
        {
          heading: 'No guaranteed outcomes',
          paragraphs: [
            'Search rankings, appearance in AI-powered search or assistants, traffic, and enquiry numbers depend on third-party platforms and are never guaranteed. The studio is responsible for delivering the agreed work to a professional standard.',
          ],
        },
        {
          heading: 'Your responsibilities',
          paragraphs: [
            'You are responsible for the accuracy of the information you provide, for holding the licences and credentials described on your website, and for meeting your own professional, ethical, and data-protection obligations, including any HIPAA or UK GDPR requirements relating to client data.',
          ],
        },
        {
          heading: 'Ownership',
          paragraphs: [
            'Once paid in full, you own the website content and design created for you. Domains and hosting accounts are registered in your name. [Clarify any reusable code or templates the studio retains rights to.]',
          ],
        },
        {
          heading: 'Liability',
          paragraphs: [
            '[Limitation of liability clause, to be drafted or reviewed by a legal professional.]',
          ],
        },
        {
          heading: 'Governing law',
          paragraphs: [`These terms are governed by the laws of ${business.governingLaw}.`],
        },
        {
          heading: 'Contact',
          paragraphs: [`Questions about these terms: ${business.email}.`],
        },
      ]}
    />
  )
}
