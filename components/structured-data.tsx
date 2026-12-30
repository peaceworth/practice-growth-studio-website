import { faqs } from '@/lib/site-content'
import { business, isPlaceholder } from '@/lib/business'
import { siteUrl } from '@/lib/site-url'

export function StructuredData() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: business.name,
    url: siteUrl,
    description:
      'Website design, local SEO, and generative engine optimisation (GEO) for private practice therapists in the United States and United Kingdom.',
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
    ],
    ...(isPlaceholder(business.email) ? {} : { email: business.email }),
    makesOffer: [
      {
        '@type': 'Offer',
        name: 'Website Launch',
        price: '850',
        priceCurrency: 'USD',
      },
      {
        '@type': 'Offer',
        name: 'Growth + Care',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: '350',
          priceCurrency: 'USD',
          unitText: 'MONTH',
        },
      },
    ],
  }

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <script
      type="application/ld+json"
      // JSON-LD must be injected as raw text; content is static and escaped below.
      dangerouslySetInnerHTML={{ __html: JSON.stringify([organization, faqPage]).replace(/</g, '\\u003c') }}
    />
  )
}
