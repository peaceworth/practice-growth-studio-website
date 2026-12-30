import { Fragment } from 'react'

/** Renders text, highlighting any [bracketed placeholder] so it is obvious it still needs editing. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('[') && part.endsWith(']') ? (
          <mark
            key={i}
            title="Editable placeholder: replace in lib/business.ts or the relevant content file"
            className="rounded-sm border-b border-dashed border-primary bg-secondary px-1 text-foreground"
          >
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}
