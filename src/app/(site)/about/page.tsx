import type {Metadata} from 'next'

import {DarkFeature, NumberChip, SectionIntro, zoneStats} from '@/components/blocks'
import {RichText} from '@/components/RichText'
import {cachedSanity, WithFetchOptions, type FetchOptions} from '@/sanity/live'
import {ABOUT_QUERY} from '@/sanity/queries'
import type {AboutPage} from '@/sanity/types'

export const metadata: Metadata = {title: 'About'}

export default function Page() {
  return <WithFetchOptions>{(options) => <About options={options} />}</WithFetchOptions>
}

async function About({options}: {options: FetchOptions}) {
  const {data} = await cachedSanity({query: ABOUT_QUERY, ...options})
  const page = data as AboutPage | null
  const {hero, story, structure, notablePeople} = page ?? {}
  const zones = structure?.zones ?? []
  const people = (notablePeople?.people ?? []).filter((p) => p.name)
  const stats = zoneStats(zones)

  return (
    <>
      <DarkFeature
        as="h1"
        eyebrow={hero?.eyebrow}
        heading={hero?.heading}
        image={hero?.image}
        cards={[hero?.motto, hero?.vision, hero?.mission]}
      />

      {structure?.heading && (
        <section className="bg-surface-alt">
          <div className="container-site grid gap-10 py-16 md:py-20 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionIntro eyebrow={structure.eyebrow} heading={structure.heading} />
              {structure.intro && <p className="mt-5 text-lg text-body">{structure.intro}</p>}
              {stats.length > 0 && (
                <dl className="mt-8 grid max-w-sm grid-cols-2 gap-4">
                  {stats.map((s) => (
                    <div key={s.label} className="flex flex-col-reverse rounded-xl bg-white p-5">
                      <dt className="mt-2 text-sm font-medium text-body">{s.label}</dt>
                      <dd className="text-5xl leading-none font-bold text-ink">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {zones.length > 0 && (
                <>
                  {structure.zonesHeading && <p className="mt-10 text-lg text-ink">{structure.zonesHeading}</p>}
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-lg text-ink marker:text-body">
                    {zones.map((z) => (
                      <li key={z._key}>{z.name}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            {zones.length > 0 && (
              <div className="space-y-4">
                {zones.map((z) => (
                  <div key={z._key} className="rounded-xl bg-white p-6">
                    <h3 className="text-[1.0625rem] font-semibold text-ink">{z.villagesTitle || z.name}</h3>
                    {z.villages && <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-body">{z.villages}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {story?.heading && (
        <section className="bg-white">
          <div className="container-site py-16 md:py-20">
            <div className="mx-auto max-w-[47.5rem]">
              <SectionIntro eyebrow={story.eyebrow} heading={story.heading} />
              <RichText value={story.body} className="mt-5 text-[1.0625rem] leading-[1.7] text-body" />
            </div>
          </div>
        </section>
      )}

      {people.length > 0 && (
        <section className="bg-surface-alt">
          <div className="container-site py-16 md:py-20">
            <SectionIntro eyebrow={notablePeople?.eyebrow} heading={notablePeople?.heading} />
            {notablePeople?.intro && <p className="mt-4 text-[0.9375rem] text-body">{notablePeople.intro}</p>}
            <ol className="mt-8 grid gap-x-16 gap-y-5 md:grid-cols-2">
              {people.map((p, i) => (
                <li key={p._key} className="flex items-start gap-4 text-[0.9375rem] text-body">
                  <NumberChip n={i + 1} />
                  <span>
                    <span className="font-semibold text-ink">{p.name}</span>
                    {p.achievement ? ` - ${p.achievement}` : ''}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
    </>
  )
}
