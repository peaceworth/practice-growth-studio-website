export const navLinks = [
  { href: '/#work', label: 'Work' },
  { href: '/#services', label: 'Services' },
  { href: '/#packages', label: 'Packages' },
  { href: '/#process', label: 'Process' },
  { href: '/#about', label: 'About' },
  { href: '/#faq', label: 'FAQ' },
]

export const serviceOptions = [
  'Website Launch ($850)',
  'Growth + Care ($350/month)',
  'Local SEO',
  'GEO / AI search readiness',
  'Monthly care for an existing site',
  'Not sure yet',
] as const

export type ServiceOption = (typeof serviceOptions)[number]

export const countryOptions = ['United States', 'United Kingdom', 'Ireland', 'Canada', 'Australia', 'Other'] as const

export const faqs = [
  {
    q: 'Who do you work with?',
    a: 'Solo therapists, counsellors, psychologists, and small group practices in the United States and the United Kingdom. The studio only works with therapy practices, and currently accepts 3 new practices per month.',
    keywords: ['who', 'work with', 'therapist', 'counselor', 'counsellor', 'group', 'uk', 'us', 'country'],
  },
  {
    q: 'What is included in the Website Launch for $850?',
    a: 'A custom, mobile-first website with on-page local SEO, Google Business Profile review, foundational schema markup for GEO, and contact or booking link integration. The exact page count and number of revision rounds are confirmed in your written proposal before any work begins. See the Packages section for the full comparison.',
    keywords: ['850', 'launch', 'include', 'website launch', 'pages', 'price', 'cost'],
  },
  {
    q: 'What does Growth + Care cover, and is there a minimum term?',
    a: 'For $350/month: ongoing local SEO, Google Business Profile updates, GEO content updates, agreed content edits, website maintenance, and a plain-English summary of work completed. There is a 3-month minimum, then it continues month-to-month. The notice period is set out in your written agreement.',
    keywords: ['350', 'month', 'growth', 'care', 'monthly', 'retainer', 'minimum', 'contract', 'cancel'],
  },
  {
    q: 'How long until I see SEO results?',
    a: 'SEO usually takes 3 to 6 months to show meaningful movement, depending on your location, competition, and starting point. Each summary covers the work completed and what has changed, so progress is visible along the way.',
    keywords: ['results', 'seo', 'how long', 'rank', 'months', 'when'],
  },
  {
    q: 'Do you guarantee rankings, AI recommendations, or new clients?',
    a: 'No. Nobody can honestly guarantee Google rankings, mentions in ChatGPT or other AI tools, or enquiry numbers, because those depend on platforms outside anyone’s control. The studio guarantees the work itself: a clear site, accurate listings, and well-structured content.',
    keywords: ['guarantee', 'promise', 'first page', 'clients', 'number one', 'chatgpt'],
  },
  {
    q: 'What is GEO?',
    a: 'GEO (generative engine optimisation) means organising your website so AI-powered search tools can find and understand accurate information about your practice: clear service pages, structured data (schema markup), and consistent business details. It improves how readable your information is; it cannot force any AI system to recommend you.',
    keywords: ['geo', 'ai', 'generative', 'ai search', 'schema'],
  },
  {
    q: 'How long does a website take?',
    a: 'Most launches take about four weeks from kickoff: strategy in week one, design and build in weeks two and three, and launch in week four. Timelines depend on how quickly content and feedback come together.',
    keywords: ['long', 'timeline', 'weeks', 'time', 'fast'],
  },
  {
    q: 'Is the website HIPAA or UK GDPR compliant?',
    a: 'Your marketing website should never collect client health information, and this studio does not claim HIPAA compliance. For intake and scheduling, your site links to the tools you already use, such as your EHR or practice-management platform. UK GDPR basics like a privacy policy and lawful contact forms are covered; you remain responsible for your own clinical data obligations.',
    keywords: ['hipaa', 'gdpr', 'privacy', 'compliant', 'secure', 'intake', 'data'],
  },
]
