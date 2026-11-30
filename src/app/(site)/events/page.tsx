import type {Metadata} from 'next'

import {EventList} from '@/components/EventList'
import {RichText} from '@/components/RichText'
import {cachedSanity, WithFetchOptions, type FetchOptions} from '@/sanity/live'
import {EVENTS_PAGE_QUERY, UPCOMING_EVENTS_QUERY} from '@/sanity/queries'
import type {EventItem, EventsPage} from '@/sanity/types'

export const metadata: Metadata = {title: 'Events'}

export default function Page() {
  return <WithFetchOptions>{(options) => <Events options={options} />}</WithFetchOptions>
}

async function Events({options}: {options: FetchOptions}) {
  const [{data: pageData}, {data: eventsData}] = await Promise.all([
    cachedSanity({query: EVENTS_PAGE_QUERY, ...options}),
    cachedSanity({query: UPCOMING_EVENTS_QUERY, params: {limit: 50}, ...options}),
  ])
  const page = pageData as EventsPage | null
  const events = (eventsData ?? []) as EventItem[]
  const {hero, directions} = page ?? {}

  return (
    <>
      <section className="bg-surface">
        <div className="container-site py-16 md:py-20">
          <div className="mx-auto max-w-[56.25rem]">
            <h1 className="text-[2.75rem] leading-[1.05] font-bold tracking-[-0.01em] text-ink md:text-[4rem]">
              {hero?.heading}
            </h1>
            {(hero?.intro || hero?.directionsLink) && (
              <p className="mt-5 text-lg text-body">
                {hero?.intro}{' '}
                {hero?.directionsLink && (
                  <a href="#directions" className="text-ink underline underline-offset-4 hover:text-primary">
                    {hero.directionsLink}
                  </a>
                )}
                {hero?.directionsLink ? '.' : ''}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="bg-surface-alt">
        <div className="container-site py-12 md:py-12">
          <EventList events={events} emptyText={page?.emptyText} variant="table" />
        </div>
      </section>

      {directions?.heading && (
        <section id="directions" className="scroll-mt-24 bg-surface">
          <div className="container-site py-16 md:py-20">
            <div className="mx-auto grid max-w-[47rem] items-center gap-10 md:grid-cols-2 md:gap-6">
              <div className="text-center">
                {directions.eyebrow && <p className="eyebrow">{directions.eyebrow}</p>}
                <h2 className="mt-3 text-[2.25rem] leading-tight font-semibold text-ink md:text-[2.75rem]">
                  {directions.heading}
                </h2>
                <RichText value={directions.body} className="mt-4 text-[0.9375rem] leading-relaxed text-body" />
              </div>
              <dl className="grid w-full content-center gap-5 rounded-xl bg-primary px-8 py-10 text-center text-white md:aspect-[345/335]">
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
            </div>
          </div>
        </section>
      )}
    </>
  )
}
