'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import { submitLead } from '@/app/actions/leads'
import { countryOptions, faqs, serviceOptions } from '@/lib/site-content'
import { cn } from '@/lib/utils'

type Message = { from: 'bot' | 'user'; text: string }
type Step = 'chat' | 'name' | 'email' | 'city' | 'region' | 'country' | 'service' | 'done'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const greeting: Message = {
  from: 'bot',
  text: 'Hi. I can answer common questions using the studio’s published FAQ, or collect a few details so the founder can follow up personally. I’m an automated assistant, not a person, and I only share information that appears on this website.',
}

const fallback =
  'I don’t have a published answer for that, and I won’t guess. Tap "Start a project" and your question can be answered personally, or browse the FAQ section.'

function findAnswer(input: string) {
  const text = input.toLowerCase()
  let best: { score: number; a: string } | null = null
  for (const f of faqs) {
    const score = f.keywords.filter((k) => text.includes(k)).length
    if (score > 0 && (!best || score > best.score)) best = { score, a: f.a }
  }
  return best?.a
}

const prompts: Partial<Record<Step, { placeholder: string; autoComplete: string }>> = {
  chat: { placeholder: 'Ask a question...', autoComplete: 'off' },
  name: { placeholder: 'Your name', autoComplete: 'name' },
  email: { placeholder: 'you@practice.com', autoComplete: 'email' },
  city: { placeholder: 'City or town', autoComplete: 'address-level2' },
  region: { placeholder: 'State, county, or region', autoComplete: 'address-level1' },
}

export function FaqChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([greeting])
  const [step, setStep] = useState<Step>('chat')
  const [input, setInput] = useState('')
  const [lead, setLead] = useState({ name: '', email: '', city: '', region: '', country: '' })
  const [pending, startTransition] = useTransition()
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open, step])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function say(...msgs: Message[]) {
    setMessages((m) => [...m, ...msgs])
  }

  function startLead() {
    setStep('name')
    say({
      from: 'bot',
      text: 'Wonderful. Please don’t share any client or health information here. First, what’s your name?',
    })
  }

  function chooseCountry(country: string) {
    say({ from: 'user', text: country })
    setLead((l) => ({ ...l, country }))
    setStep('service')
    say({ from: 'bot', text: 'Last question: which service are you interested in?' })
  }

  function chooseService(service: string) {
    say({ from: 'user', text: service })
    startTransition(async () => {
      const res = await submitLead({ ...lead, service, message: '', source: 'chatbot' })
      if (res.ok) {
        setStep('done')
        say({
          from: 'bot',
          text: `Thank you, ${lead.name.split(' ')[0]}. Your details were received and you’ll get a personal reply at ${lead.email}.`,
        })
      } else {
        say({ from: 'bot', text: res.error })
        if (res.notConfigured) setStep('done')
      }
    })
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const value = input.trim()
    if (!value) return
    setInput('')
    say({ from: 'user', text: value })

    if (step === 'name') {
      if (value.length < 2) return say({ from: 'bot', text: 'Could you share your full name?' })
      setLead((l) => ({ ...l, name: value.slice(0, 120) }))
      setStep('email')
      return say({ from: 'bot', text: 'Nice to meet you. What’s the best email to reach you?' })
    }
    if (step === 'email') {
      if (!EMAIL_RE.test(value)) return say({ from: 'bot', text: 'That email doesn’t look quite right. Could you try again?' })
      setLead((l) => ({ ...l, email: value.slice(0, 200) }))
      setStep('city')
      return say({ from: 'bot', text: 'Which city or town is your practice in?' })
    }
    if (step === 'city') {
      if (value.length < 2) return say({ from: 'bot', text: 'Please share the city or town.' })
      setLead((l) => ({ ...l, city: value.slice(0, 100) }))
      setStep('region')
      return say({ from: 'bot', text: 'And the state, county, or region?' })
    }
    if (step === 'region') {
      if (value.length < 2) return say({ from: 'bot', text: 'Please share the state, county, or region.' })
      setLead((l) => ({ ...l, region: value.slice(0, 100) }))
      setStep('country')
      return say({ from: 'bot', text: 'Which country?' })
    }

    say({ from: 'bot', text: findAnswer(value) ?? fallback })
  }

  const prompt = prompts[step]
  const chipClass =
    'rounded-full border border-primary/40 bg-background px-3 py-1.5 text-left text-xs hover:bg-secondary disabled:opacity-60'

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <div
          id="faq-assistant"
          role="dialog"
          aria-label="FAQ assistant"
          className="flex h-[min(34rem,calc(100dvh-6rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-xl shadow-foreground/10"
        >
          <div className="flex items-center justify-between bg-primary px-5 py-4 text-primary-foreground">
            <div>
              <p className="font-serif text-lg leading-none">Practice Growth Studio</p>
              <p className="mt-1 text-xs text-primary-foreground/80">Automated FAQ assistant</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex size-9 items-center justify-center rounded-full hover:bg-primary-foreground/10"
            >
              <X className="size-4" aria-hidden="true" />
              <span className="sr-only">Close assistant</span>
            </button>
          </div>

          <div ref={listRef} aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto bg-card/60 p-4">
            {messages.map((m, i) => (
              <p
                key={i}
                className={cn(
                  'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                  m.from === 'bot'
                    ? 'self-start rounded-bl-md bg-background'
                    : 'self-end rounded-br-md bg-primary text-primary-foreground',
                )}
              >
                {m.text}
              </p>
            ))}

            {step === 'chat' && (
              <div className="flex flex-col gap-2 pt-1">
                <button
                  type="button"
                  onClick={startLead}
                  className="self-start rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                >
                  Start a project
                </button>
                <div className="flex flex-wrap gap-2">
                  {faqs.slice(1, 6).map((f) => (
                    <button
                      key={f.q}
                      type="button"
                      onClick={() => say({ from: 'user', text: f.q }, { from: 'bot', text: f.a })}
                      className={chipClass}
                    >
                      {f.q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 'country' && (
              <div className="flex flex-wrap gap-2 pt-1">
                {countryOptions.map((c) => (
                  <button key={c} type="button" onClick={() => chooseCountry(c)} className={chipClass}>
                    {c}
                  </button>
                ))}
              </div>
            )}

            {step === 'service' && (
              <div className="flex flex-wrap gap-2 pt-1">
                {serviceOptions.map((s) => (
                  <button key={s} type="button" disabled={pending} onClick={() => chooseService(s)} className={chipClass}>
                    {s}
                  </button>
                ))}
              </div>
            )}

            {step === 'done' && (
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className="self-start text-sm text-primary underline underline-offset-4"
              >
                Go to the contact section
              </a>
            )}
          </div>

          {prompt && (
            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-border p-3">
              <label htmlFor="chat-input" className="sr-only">
                {prompt.placeholder}
              </label>
              <input
                ref={inputRef}
                id="chat-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.nativeEvent.isComposing || e.keyCode === 229)) e.preventDefault()
                }}
                type={step === 'email' ? 'email' : 'text'}
                autoComplete={prompt.autoComplete}
                placeholder={prompt.placeholder}
                maxLength={300}
                className="min-w-0 flex-1 rounded-full border border-input bg-background px-4 py-2.5 text-base outline-none focus-visible:border-ring sm:text-sm"
              />
              <button
                type="submit"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
              >
                <Send className="size-4" aria-hidden="true" />
                <span className="sr-only">Send</span>
              </button>
            </form>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="faq-assistant"
        className="flex items-center gap-2 rounded-full bg-primary py-3.5 pl-4 pr-5 text-sm font-medium text-primary-foreground shadow-lg shadow-foreground/15 transition-transform hover:-translate-y-0.5"
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <MessageCircle className="size-5" aria-hidden="true" />}
        {open ? 'Close' : 'Questions?'}
      </button>
    </div>
  )
}
