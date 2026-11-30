import type {Card, Person} from '@/sanity/types'

/** Dark blue band: label + big heading on the left, stacked cards on the right (About, Leadership). */
export function DarkFeature({
  eyebrow,
  heading,
  cards,
  as: Heading = 'h2',
}: {
  eyebrow?: string
  heading?: string
  cards: (Card | undefined)[]
  as?: 'h1' | 'h2'
}) {
  const filled = cards.filter((c): c is Card => Boolean(c?.title))
  return (
    <section className="bg-primary text-white">
      <div className="container-site grid gap-10 py-16 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-[5.5rem]">
        <div>
          {eyebrow && <p className="eyebrow text-white/70">{eyebrow}</p>}
          <Heading className="mt-4 text-[2.75rem] leading-[1.08] font-bold tracking-[-0.01em] md:text-[3.5rem] lg:text-[4rem]">
            {heading}
          </Heading>
        </div>
        {filled.length > 0 && (
          <div className="space-y-4">
            {filled.map((card, i) => (
              <div key={i} className="rounded-xl bg-white/8 p-6">
                <h3 className="text-base font-semibold">{card.title}</h3>
                {card.text && <p className="mt-1.5 text-sm leading-relaxed text-white/75">{card.text}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export function SectionIntro({eyebrow, heading, className = ''}: {eyebrow?: string; heading?: string; className?: string}) {
  return (
    <div className={className}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {heading && (
        <h2 className="mt-3 text-[2.25rem] leading-[1.1] font-bold tracking-[-0.01em] text-ink md:text-[3rem]">{heading}</h2>
      )}
    </div>
  )
}

/** "1. **Name** - Role" */
export function PeopleList({people, className = ''}: {people?: Person[]; className?: string}) {
  if (!people?.length) return null
  return (
    <ol className={`list-decimal space-y-1 pl-6 marker:text-body ${className}`}>
      {people.map((p) => (
        <li key={p._key} className="pl-1">
          <span className="font-semibold text-ink">{p.name}</span>
          {p.role ? ` - ${p.role}` : ''}
        </li>
      ))}
    </ol>
  )
}

/** Small white number chip used in numbered grids. */
export function NumberChip({n}: {n: number}) {
  return (
    <span className="grid size-6 shrink-0 place-items-center rounded-md bg-white text-xs font-bold text-ink shadow-[0_1px_2px_rgb(52_63_82/0.08)]">
      {n}
    </span>
  )
}
