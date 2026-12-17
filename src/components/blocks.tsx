import type {Card, Person, SanityImage as SanityImageValue} from '@/sanity/types'

import {SanityImage} from './SanityImage'

/**
 * Dark blue band. Without a portrait: label + big heading on the left, stacked cards on the right.
 * With a portrait: heading and cards stacked on the left, portrait on the right.
 */
export function DarkFeature({
  eyebrow,
  heading,
  cards,
  portrait,
  image,
  as: Heading = 'h2',
}: {
  eyebrow?: string
  heading?: string
  cards: (Card | undefined)[]
  portrait?: SanityImageValue
  /** Shown uncropped under the heading. */
  image?: SanityImageValue
  as?: 'h1' | 'h2'
}) {
  const filled = cards.filter((c): c is Card => Boolean(c?.title))
  const hasPortrait = Boolean(portrait?.asset)
  const dims = (image?.asset as {metadata?: {dimensions?: {width: number; height: number}}} | undefined)?.metadata
    ?.dimensions

  const cardStack =
    filled.length > 0 ? (
      <div className={`space-y-4 ${hasPortrait ? 'mt-8' : ''}`}>
        {filled.map((card, i) => (
          <div key={i} className="rounded-xl bg-white/8 p-6">
            <h3 className="text-base font-semibold">{card.title}</h3>
            {card.text && <p className="mt-1.5 text-sm leading-relaxed text-white/75">{card.text}</p>}
            {card.list && card.list.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-white/75 marker:text-mint">
                {card.list.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    ) : null

  return (
    <section className="bg-primary text-white">
      <div
        className={`container-site grid gap-10 py-16 md:py-20 lg:gap-16 lg:py-[5.5rem] ${hasPortrait || cardStack ? 'lg:grid-cols-2' : ''}`}
      >
        <div>
          {eyebrow && <p className="eyebrow text-white/70">{eyebrow}</p>}
          <Heading className="mt-4 text-[2.75rem] leading-[1.08] font-bold tracking-[-0.01em] md:text-[3.5rem] lg:text-[4rem]">
            {heading}
          </Heading>
          {image?.asset && (
            <SanityImage
              image={image}
              width={dims?.width ?? 1200}
              height={dims?.height ?? 800}
              sizes="(min-width: 1024px) 540px, 100vw"
              className="mt-8 h-auto w-full rounded-xl"
            />
          )}
          {hasPortrait && cardStack}
        </div>
        {portrait && hasPortrait ? (
          <div className="relative aspect-4/5 w-full max-w-md overflow-hidden rounded-xl bg-white/8 lg:ml-auto">
            <SanityImage
              image={portrait}
              fill
              sizes="(min-width: 1024px) 448px, 100vw"
              alt={portrait.alt || heading}
              className="object-cover"
              style={{objectPosition: `${(portrait.hotspot?.x ?? 0.5) * 100}% ${(portrait.hotspot?.y ?? 0.2) * 100}%`}}
            />
          </div>
        ) : (
          cardStack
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

/** "4 Zones", "27 Villages", counted from the About page's zones (villages are comma-separated). */
export function zoneStats(zones: {villages?: string}[]) {
  const villages = zones.reduce((n, z) => n + (z.villages ?? '').split(',').filter((v) => v.trim()).length, 0)
  return [
    {label: zones.length === 1 ? 'Zone' : 'Zones', value: zones.length},
    {label: villages === 1 ? 'Village' : 'Villages', value: villages},
  ].filter((s) => s.value > 0)
}

/** Small white number chip used in numbered grids. */
export function NumberChip({n}: {n: number}) {
  return (
    <span className="grid size-6 shrink-0 place-items-center rounded-md bg-white text-xs font-bold text-ink shadow-[0_1px_2px_rgb(52_63_82/0.08)]">
      {n}
    </span>
  )
}
