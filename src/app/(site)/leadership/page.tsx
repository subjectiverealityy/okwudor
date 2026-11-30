import type {Metadata} from 'next'
import Link from 'next/link'

import {DarkFeature, NumberChip, PeopleList, SectionIntro} from '@/components/blocks'
import {RichText} from '@/components/RichText'
import {cachedSanity, WithFetchOptions, type FetchOptions} from '@/sanity/live'
import {LEADERSHIP_QUERY} from '@/sanity/queries'
import type {LeadershipPage} from '@/sanity/types'

export const metadata: Metadata = {title: 'Leadership'}

export default function Page() {
  return <WithFetchOptions>{(options) => <Leadership options={options} />}</WithFetchOptions>
}

async function Leadership({options}: {options: FetchOptions}) {
  const {data} = await cachedSanity({query: LEADERSHIP_QUERY, ...options})
  const page = data as LeadershipPage | null
  const {hero, officers, committees, ugoeze, lolos, assembly, visit} = page ?? {}

  return (
    <>
      <DarkFeature as="h1" eyebrow={hero?.eyebrow} heading={hero?.heading} cards={[hero?.process, hero?.past]} />

      {officers?.heading && (
        <section className="bg-white">
          <div className="container-site py-16 md:py-20">
            <div className="mx-auto max-w-[47.5rem]">
              <SectionIntro eyebrow={officers.eyebrow} heading={officers.heading} />
              <PeopleList people={officers.people} className="mt-6 text-[1.0625rem] text-body" />
            </div>
          </div>
        </section>
      )}

      {committees?.heading && (
        <section className="bg-surface-alt">
          <div className="container-site py-16 md:py-20">
            <SectionIntro eyebrow={committees.eyebrow} heading={committees.heading} />
            {committees.intro && (
              <p className="mt-5 max-w-[26rem] text-[0.9375rem] leading-relaxed text-body">{committees.intro}</p>
            )}
            <ol className="mt-10 space-y-8">
              {(committees.list ?? []).map((c, i) => (
                <li key={c._key}>
                  <p className="flex items-center gap-3.5 text-[0.9375rem] text-body italic">
                    <NumberChip n={i + 1} />
                    {c.name}
                  </p>
                  {c.members?.length ? (
                    <ul className="mt-3 ml-[2.875rem] list-disc space-y-1 pl-4 text-sm text-body marker:text-body/60">
                      {c.members.map((m) => (
                        <li key={m._key}>
                          {m.role ? `${m.role} - ` : ''}
                          <span className="font-semibold text-ink">{m.name}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {ugoeze?.heading && <DarkFeature eyebrow={ugoeze.eyebrow} heading={ugoeze.heading} cards={[ugoeze.card]} />}

      {lolos?.heading && (
        <section className="bg-white">
          <div className="container-site py-16 md:py-20">
            <div className="mx-auto max-w-[47.5rem]">
              <SectionIntro eyebrow={lolos.eyebrow} heading={lolos.heading} />
              <PeopleList people={lolos.people} className="mt-6 text-[1.0625rem] text-body" />
            </div>
          </div>
        </section>
      )}

      {assembly?.heading && (
        <section className="bg-surface-alt">
          <div className="container-site py-16 md:py-20">
            <div className="max-w-[40rem]">
              <SectionIntro eyebrow={assembly.eyebrow} heading={assembly.heading} />
              <PeopleList people={assembly.people} className="mt-5 text-[0.9375rem] text-body" />
              <RichText value={assembly.body} className="mt-6 text-[0.9375rem] leading-relaxed text-body" />
            </div>
          </div>
        </section>
      )}

      {visit?.heading && (
        <section className="bg-surface">
          <div className="container-site py-16 text-center md:py-20">
            <h2 className="text-[2.25rem] leading-tight font-semibold text-ink md:text-[3rem]">{visit.heading}</h2>
            {visit.text && <p className="mx-auto mt-4 max-w-[38rem] text-[0.9375rem] leading-relaxed text-body">{visit.text}</p>}
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              {visit.eventsButton && (
                <Link href="/events" className="btn btn-primary">
                  {visit.eventsButton}
                </Link>
              )}
              {visit.faqButton && (
                <Link href="/faqs" className="btn btn-outline">
                  {visit.faqButton}
                </Link>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
