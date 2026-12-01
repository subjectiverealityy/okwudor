import {stegaClean} from 'next-sanity'

import {RichText} from '@/components/RichText'
import type {EventsPage} from '@/sanity/types'

/** "Find Our Town": text, a Town/LGA/State card and a Google map, three equal columns on desktop. */
export function Directions({directions, className = ''}: {directions?: EventsPage['directions']; className?: string}) {
  if (!directions?.heading) return null

  const mapQuery = directions.town
    ? [directions.town, directions.lga && `${directions.lga} LGA`, directions.state && `${directions.state} State`]
        .map((part) => stegaClean(part))
        .filter(Boolean)
        .concat('Nigeria')
        .join(', ')
    : ''

  return (
    <section id="directions" className={`scroll-mt-24 ${className}`}>
      <div className="container-site py-16 md:py-20">
        <div className="mx-auto grid max-w-[47rem] items-center gap-10 md:grid-cols-2 md:gap-6 lg:max-w-6xl lg:grid-cols-3">
          <div className="text-center">
            {directions.eyebrow && <p className="eyebrow">{directions.eyebrow}</p>}
            <h2 className="mt-3 text-[2.25rem] leading-tight font-semibold text-ink md:text-[2.75rem]">{directions.heading}</h2>
            <RichText value={directions.body} className="mt-4 px-4 text-[0.9375rem] leading-relaxed text-body" />
          </div>
          <dl className="grid w-full content-center gap-5 rounded-xl bg-primary px-8 py-10 text-center text-white md:aspect-345/335">
            {[
              ['Town', directions.town],
              ['LGA', directions.lga],
              ['State', directions.state],
            ].map(([label, value]) =>
              value ? (
                <div key={label}>
                  <dt className="text-[0.6875rem] font-semibold tracking-[0.14em] text-white/60 uppercase">{label}</dt>
                  <dd className="mt-1 text-base font-semibold">{value}</dd>
                </div>
              ) : null,
            )}
          </dl>
          {mapQuery && (
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-white md:col-span-2 lg:col-span-1 lg:aspect-345/335">
              <iframe
                src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                title={`Map of ${stegaClean(directions.town) || 'Okwudor'}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="size-full border-0"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
