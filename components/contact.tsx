'use client'

import { useState, useTransition } from 'react'
import { CheckCircle2, Mail, ShieldAlert } from 'lucide-react'
import { submitLead, type LeadField } from '@/app/actions/leads'
import { countryOptions, serviceOptions } from '@/lib/site-content'
import { business, isPlaceholder } from '@/lib/business'
import { RichText } from './rich-text'
import { cn } from '@/lib/utils'

const fieldClass =
  'w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none transition focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-[invalid=true]:border-destructive'

type Errors = Partial<Record<LeadField, string>>

function Field({
  id,
  label,
  error,
  hint,
  className,
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function ContactEmail() {
  if (isPlaceholder(business.email)) return <RichText text={business.email} />
  return (
    <a href={`mailto:${business.email}`} className="underline underline-offset-4 hover:text-primary">
      {business.email}
    </a>
  )
}

export function Contact() {
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [done, setDone] = useState(false)

  function describedBy(id: LeadField, hasHint = false) {
    if (errors[id]) return `c-${id}-error`
    return hasHint ? `c-${id}-hint` : undefined
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setError(null)
    setErrors({})
    startTransition(async () => {
      const res = await submitLead({
        name: data.get('name'),
        email: data.get('email'),
        city: data.get('city'),
        region: data.get('region'),
        country: data.get('country'),
        service: data.get('service'),
        message: data.get('message'),
        source: 'contact-form',
      })
      if (res.ok) {
        setDone(true)
        return
      }
      setError(res.error)
      setErrors(res.fieldErrors ?? {})
      const firstInvalid = res.fieldErrors && Object.keys(res.fieldErrors)[0]
      if (firstInvalid) form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
    })
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-card py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Contact</p>
          <h2 id="contact-title" className="font-serif text-4xl leading-tight tracking-tight text-balance md:text-5xl">
            Let&apos;s talk about your practice.
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            Share a little about where you practise and what you need. Practices in the US, the UK, and beyond are
            welcome. Expect a personal reply within <RichText text={business.replyTime} />.
          </p>
          <div className="flex items-start gap-3 rounded-2xl border border-border bg-background p-4 text-sm leading-relaxed">
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <p>
              <strong className="font-medium">Please do not include confidential client or patient health
              information</strong> in this form. It is for business enquiries only.
            </p>
          </div>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="size-4 text-primary" aria-hidden="true" />
            <span>
              Prefer email? <ContactEmail />
            </span>
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Your details are used only to reply to your enquiry. See the{' '}
            <a href="/privacy" className="underline underline-offset-4 hover:text-foreground">
              Privacy Policy
            </a>{' '}
            for how information is handled.
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-background p-6 md:p-10 lg:col-span-7">
          {done ? (
            <div role="status" className="flex flex-col items-start gap-4 py-8">
              <CheckCircle2 className="size-8 text-primary" aria-hidden="true" />
              <h3 className="font-serif text-3xl">Thank you, your enquiry was received.</h3>
              <p className="leading-relaxed text-muted-foreground">
                I&apos;ll reply personally within <RichText text={business.replyTime} /> to arrange a free call.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-describedby="form-status">
              <Field id="c-name" label="Name" error={errors.name}>
                <input
                  id="c-name"
                  name="name"
                  required
                  minLength={2}
                  maxLength={120}
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={describedBy('name')}
                  className={fieldClass}
                />
              </Field>
              <Field id="c-email" label="Email" error={errors.email}>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={describedBy('email')}
                  className={fieldClass}
                />
              </Field>
              <Field id="c-city" label="City or town" error={errors.city}>
                <input
                  id="c-city"
                  name="city"
                  required
                  maxLength={100}
                  autoComplete="address-level2"
                  aria-invalid={!!errors.city}
                  aria-describedby={describedBy('city')}
                  className={fieldClass}
                />
              </Field>
              <Field
                id="c-region"
                label="State, county, or region"
                hint="e.g. California, or Greater Manchester"
                error={errors.region}
              >
                <input
                  id="c-region"
                  name="region"
                  required
                  maxLength={100}
                  autoComplete="address-level1"
                  aria-invalid={!!errors.region}
                  aria-describedby={describedBy('region', true)}
                  className={fieldClass}
                />
              </Field>
              <Field id="c-country" label="Country" error={errors.country}>
                <select
                  id="c-country"
                  name="country"
                  required
                  defaultValue=""
                  aria-invalid={!!errors.country}
                  aria-describedby={describedBy('country')}
                  className={fieldClass}
                >
                  <option value="" disabled>
                    Select a country
                  </option>
                  {countryOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="c-service" label="Service needed" error={errors.service}>
                <select
                  id="c-service"
                  name="service"
                  required
                  defaultValue=""
                  aria-invalid={!!errors.service}
                  aria-describedby={describedBy('service')}
                  className={fieldClass}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="c-message" label="Anything else? (optional)" className="sm:col-span-2">
                <textarea
                  id="c-message"
                  name="message"
                  rows={4}
                  maxLength={2000}
                  placeholder="Your specialties, current website, or goals. No client information, please."
                  className={fieldClass}
                />
              </Field>
              <div id="form-status" aria-live="polite" className="sm:col-span-2">
                {error && (
                  <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    {error}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={pending}
                className="rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60 sm:col-span-2 sm:justify-self-start"
              >
                {pending ? 'Sending...' : 'Send enquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
