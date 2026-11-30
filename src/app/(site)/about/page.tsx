import type {Metadata} from 'next'

import {DarkFeature, NumberChip, SectionIntro} from '@/components/blocks'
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

  return (
    <>
      <DarkFeature as="h1" eyebrow={hero?.eyebrow} heading={hero?.heading} cards={[hero?.motto, hero?.vision, hero?.mission]} />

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

      {structure?.heading && (
        <section className="bg-primary text-white">
          <div className="container-site grid gap-10 py-16 md:py-20 lg:grid-cols-2 lg:gap-16">
            <div>
              {structure.eyebrow && <p className="eyebrow text-white/70">{structure.eyebrow}</p>}
              <h2 className="mt-4 text-[2.75rem] leading-[1.08] font-bold tracking-[-0.01em] md:text-[3.5rem] lg:text-[4rem]">
                {structure.heading}
              </h2>
              {structure.intro && <p className="mt-5 text-lg text-white/85">{structure.intro}</p>}
              {zones.length > 0 && (
                <>
                  {structure.zonesHeading && <p className="mt-10 text-lg text-white/85">{structure.zonesHeading}</p>}
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-lg marker:text-white/70">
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
                  <div key={z._key} className="rounded-xl bg-white/8 p-6">
                    <h3 className="text-base font-semibold">{z.villagesTitle || z.name}</h3>
                    {z.villages && <p className="mt-1.5 text-sm leading-relaxed text-white/75">{z.villages}</p>}
                  </div>
                ))}
              </div>
            )}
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
