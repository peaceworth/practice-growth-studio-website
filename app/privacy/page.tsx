import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'
import { business } from '@/lib/business'

export const metadata: Metadata = {
  title: 'Privacy Policy | Practice Growth Studio',
  description: 'How Practice Growth Studio collects, uses, and protects information submitted through this website.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`This policy explains how ${business.name} ("the studio", "I", "me"), operated by ${business.legalEntity}, handles information collected through this website. It applies to visitors and prospective clients in ${business.serviceRegions} and elsewhere.`}
      sections={[
        {
          heading: 'Information collected',
          paragraphs: [
            'When you use the contact form or the FAQ assistant to start a project, the studio collects your name, email address, practice city, region, and country, the service you are interested in, and any optional message you write.',
            'Please do not submit confidential client or patient health information. This website is not designed to receive clinical information, and any such information received will be deleted.',
          ],
        },
        {
          heading: 'How your information is used',
          paragraphs: [
            'Your details are used only to respond to your enquiry, arrange a call, and, if you become a client, to deliver the agreed services. Your information is not sold, rented, or used for unrelated marketing.',
            'For visitors in the UK, the lawful basis for processing is legitimate interests in responding to business enquiries, and contract where you become a client.',
          ],
        },
        {
          heading: 'Website analytics',
          paragraphs: [
            'This website uses Vercel Web Analytics to understand aggregate visitor numbers and page views. It is designed not to use cookies and does not collect information that identifies you personally.',
          ],
        },
        {
          heading: 'Third-party services',
          paragraphs: [
            'The website is hosted by Vercel Inc. Enquiry submissions are stored in a database provided by [Database provider, e.g. Neon]. Email correspondence is handled through [Email provider]. These providers process data on the studio’s behalf and may store it outside your country, including in the United States.',
            'If a client project uses additional tools, such as booking or EHR platforms, those tools are chosen and contracted by the practice and are governed by their own privacy terms.',
          ],
        },
        {
          heading: 'HIPAA',
          paragraphs: [
            'The studio does not claim that this website or its infrastructure is HIPAA compliant, and does not act as a business associate for protected health information. Clinical intake should always happen through your own HIPAA-appropriate systems.',
          ],
        },
        {
          heading: 'Retention',
          paragraphs: [
            'Enquiry details are kept for [12 months] if you do not become a client, and for the duration of the engagement plus [period] if you do, after which they are deleted.',
          ],
        },
        {
          heading: 'Your rights',
          paragraphs: [
            'You can ask to access, correct, or delete the information held about you, or object to its use, by emailing the address below. UK residents may also complain to the Information Commissioner’s Office (ico.org.uk). Depending on where you live in the US, state privacy laws may give you similar rights.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [`Questions about this policy: ${business.email}. Postal address: ${business.registeredAddress}.`],
        },
      ]}
    />
  )
}
