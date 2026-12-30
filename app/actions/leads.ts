'use server'

import { getDb } from '@/lib/db'
import { leads } from '@/lib/db/schema'
import { countryOptions, serviceOptions } from '@/lib/site-content'

export type LeadField = 'name' | 'email' | 'city' | 'region' | 'country' | 'service' | 'message'

export type LeadResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Partial<Record<LeadField, string>>; notConfigured?: boolean }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').slice(0, max) : ''
}

export async function submitLead(input: Record<LeadField | 'source', unknown>): Promise<LeadResult> {
  const name = clean(input.name, 120)
  const email = clean(input.email, 200).toLowerCase()
  const city = clean(input.city, 100)
  const region = clean(input.region, 100)
  const country = clean(input.country, 60)
  const service = clean(input.service, 80)
  const message = typeof input.message === 'string' ? input.message.trim().slice(0, 2000) : ''
  const source = input.source === 'chatbot' ? 'chatbot' : 'contact-form'

  const fieldErrors: Partial<Record<LeadField, string>> = {}
  if (name.length < 2) fieldErrors.name = 'Please enter your name.'
  if (!EMAIL_RE.test(email)) fieldErrors.email = 'Please enter a valid email address.'
  if (city.length < 2) fieldErrors.city = 'Please enter your city or town.'
  if (region.length < 2) fieldErrors.region = 'Please enter your state, county, or region.'
  if (!(countryOptions as readonly string[]).includes(country)) fieldErrors.country = 'Please choose a country.'
  if (!(serviceOptions as readonly string[]).includes(service)) fieldErrors.service = 'Please choose a service.'

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, error: 'Please check the highlighted fields.', fieldErrors }
  }

  const db = getDb()
  if (!db) {
    return {
      ok: false,
      notConfigured: true,
      error:
        'Online inquiries are not connected yet, so your message was not sent. Please contact the studio by email instead.',
    }
  }

  try {
    await db.insert(leads).values({ name, email, city, region, country, service, message: message || null, source })
    return { ok: true }
  } catch (error) {
    console.error('Lead submission failed', error)
    return { ok: false, error: 'Your inquiry could not be sent. Please try again, or contact the studio by email.' }
  }
}
