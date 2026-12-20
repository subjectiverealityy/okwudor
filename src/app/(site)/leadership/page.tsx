import type {Metadata} from 'next'
import Link from 'next/link'

import {DarkFeature, PeopleList, SectionIntro} from '@/components/blocks'
import {RichText} from '@/components/RichText'
import {cachedSanity, WithFetchOptions, type FetchOptions} from '@/sanity/live'
import {LEADERSHIP_QUERY} from '@/sanity/queries'
import {SanityImage} from '@/components/SanityImage'
import type {LeadershipPage, SanityImage as SanityImageValue} from '@/sanity/types'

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
      <DarkFeature
        as="h1"
        eyebrow={hero?.eyebrow}
        heading={hero?.heading}
        portrait={hero?.portrait}
        cards={[hero?.process, hero?.past]}
      />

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

      {committees?.list?.length ? (
        <section className="bg-surface-alt">
          <div className="container-site py-16 md:py-20">
            {committees.eyebrow && (
              <h2 className="text-2xl leading-tight font-semibold text-ink md:text-[1.75rem]">{committees.eyebrow}</h2>
            )}
            {committees.intro && (
              <p className="mt-3 max-w-[38rem] text-[0.9375rem] leading-relaxed text-body">{committees.intro}</p>
            )}
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {committees.list.map((c) => (
                <li key={c._key} className="rounded-xl bg-white p-6">
                  <h3 className="text-lg leading-snug font-semibold text-ink">{c.name}</h3>
                  {c.members?.length ? (
                    <ul className="mt-4 space-y-3 border-t border-line pt-4">
                      {c.members.map((m) => (
                        <li key={m._key}>
                          {m.role && <p className="text-[0.8125rem] text-body">{m.role}</p>}
                          <p className="text-[0.9375rem] font-semibold text-ink">{m.name}</p>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {ugoeze?.heading && (
        <DarkFeature eyebrow={ugoeze.eyebrow} heading={ugoeze.heading} portrait={ugoeze.portrait} cards={[]} />
      )}

      {lolos?.heading && (
        <section className="bg-white">
          <div className="container-site py-16 md:py-20">
            <div className="mx-auto max-w-[47.5rem]">
              <SectionIntro eyebrow={lolos.eyebrow} heading={lolos.heading} />
              {lolos.text && <p className="mt-5 text-[0.9375rem] leading-relaxed text-body">{lolos.text}</p>}
              <PeopleList people={lolos.people} className="mt-6 text-[1.0625rem] text-body" />
            </div>
          </div>
        </section>
      )}

      {assembly?.heading && (
        <section className="bg-surface-alt">
          <div className="container-site py-16 md:py-20">
            <div className="mx-auto max-w-[47.5rem]">
              <SectionIntro eyebrow={assembly.eyebrow} heading={assembly.heading} />
              <RichText value={assembly.body} className="mt-5 text-[0.9375rem] leading-relaxed text-body" />
              <PeopleList people={assembly.people} className="mt-6 text-[1.0625rem] text-body" />
              {(assembly.photo?.asset || assembly.photo2?.asset) && (
                // Stacked and centred at every width; the second photo is always narrower than the first.
                <div className="mt-10 flex flex-col items-center gap-8">
                  <AssemblyPhoto
                    image={assembly.photo}
                    caption={assembly.photoCaption}
                    className="w-full max-w-[22rem]"
                    sizes="(min-width: 400px) 352px, 100vw"
                  />
                  <AssemblyPhoto
                    image={assembly.photo2}
                    caption={assembly.photo2Caption}
                    className="w-4/5 max-w-[17.5rem]"
                    sizes="(min-width: 400px) 280px, 80vw"
                  />
                </div>
              )}
              {assembly.zonalChairmen?.length ? (
                <div className="mt-10">
                  {assembly.zonalHeading && <h3 className="eyebrow">{assembly.zonalHeading}</h3>}
                  <PeopleList people={assembly.zonalChairmen} className="mt-4 text-[1.0625rem] text-body" />
                </div>
              ) : null}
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
                <Link href="/#events" className="btn btn-primary">
                  {visit.eventsButton}
                </Link>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

function AssemblyPhoto({
  image,
  caption,
  className,
  sizes,
}: {
  image?: SanityImageValue
  caption?: string
  className: string
  sizes: string
}) {
  if (!image?.asset) return null
  return (
    <figure className={className}>
      <div className="relative aspect-3/4 overflow-hidden rounded-xl bg-white">
        <SanityImage image={image} fill sizes={sizes} className="object-contain" />
      </div>
      {caption && <figcaption className="mt-3 text-center text-sm font-medium text-ink">{caption}</figcaption>}
    </figure>
  )
}
