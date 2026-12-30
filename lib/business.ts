/**
 * Single source of truth for business details that are not yet confirmed.
 * Any text wrapped in [square brackets] is rendered on the site as a visible,
 * highlighted placeholder. Replace the bracketed text with the real detail
 * (and remove the brackets) once the decision is made.
 */
export const business = {
  name: 'Practice Growth Studio',
  founderName: '[Founder Name]',
  founderRole: 'Founder, Practice Growth Studio',
  // Path inside /public, e.g. '/images/founder.jpg'. Leave null until a photo is available.
  founderPhoto: null as string | null,
  email: '[hello@yourdomain.com]',
  legalEntity: '[Registered business name and entity type]',
  registeredAddress: '[Registered business address]',
  baseLocation: '[City, Country where the studio is based]',
  governingLaw: '[Governing law, e.g. England and Wales, or a US state]',
  replyTime: '[2 business days]',
  serviceRegions: 'the United States and the United Kingdom',
  legalLastUpdated: '[Date]',
}

export const PLACEHOLDER_RE = /\[[^\]]+\]/

export function isPlaceholder(value: string | null | undefined) {
  return !value || PLACEHOLDER_RE.test(value)
}
