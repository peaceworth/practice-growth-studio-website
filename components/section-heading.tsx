import { cn } from '@/lib/utils'

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  className,
}: {
  id?: string
  eyebrow: string
  title: string
  description?: string
  className?: string
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-4', className)}>
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h2 id={id} className="font-serif text-4xl leading-tight tracking-tight text-balance md:text-5xl">
        {title}
      </h2>
      {description && <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{description}</p>}
    </div>
  )
}
