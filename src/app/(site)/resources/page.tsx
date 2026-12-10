import type {Metadata} from 'next'
import Link from 'next/link'
import {stegaClean} from 'next-sanity'

import {RichText} from '@/components/RichText'
import {cachedSanity, WithFetchOptions, type FetchOptions} from '@/sanity/live'
import {RESOURCES_QUERY} from '@/sanity/queries'
import type {ResourceCard, ResourcesPage} from '@/sanity/types'

export const metadata: Metadata = {title: 'Resources'}

export default function Page() {
  return <WithFetchOptions>{(options) => <Resources options={options} />}</WithFetchOptions>
}

async function Resources({options}: {options: FetchOptions}) {
  const {data} = await cachedSanity({query: RESOURCES_QUERY, ...options})
  const {page, donateHref} = (data ?? {}) as {page?: ResourcesPage | null; donateHref?: string}
  const hero = page?.hero
  // The site's donate link may point back to this page, so until a real donation link is set in
  // Site settings the Projects button scrolls to the contact box instead.
  const donate = stegaClean(donateHref)
  const donateButton = page?.projects?.buttonLabel
    ? {label: page.projects.buttonLabel, href: donate && donate !== '/resources' ? donate : '#contact'}
    : null

  return (
    <>
      <section className="bg-chip">
        <div className="container-site py-16 text-center md:py-20">
          {hero?.eyebrow && <p className="eyebrow">{hero.eyebrow}</p>}
          <h1 className="mt-4 text-[2.75rem] leading-[1.08] font-bold tracking-[-0.01em] text-ink md:text-[4rem]">
            {hero?.heading}
          </h1>
          {hero?.intro && <p className="mx-auto mt-5 max-w-[40rem] text-lg leading-relaxed text-body">{hero.intro}</p>}
          {(hero?.phone || hero?.email) && (
            <div
              id="contact"
              className="mx-auto mt-10 max-w-[23.5rem] scroll-mt-28 rounded-xl bg-white px-6 py-6 text-[0.9375rem] font-medium text-ink"
            >
              {hero.contactHeading && <p className="font-semibold">{hero.contactHeading}</p>}
              {hero.phone && (
                <p className="mt-1">
                  Call our line:{' '}
                  <a href={`tel:${stegaClean(hero.phone).replace(/[^\d+]/g, '')}`} className="hover:text-primary">
                    {hero.phone}
                  </a>
                </p>
              )}
              {hero.email && (
                <p className="mt-1">
                  Email:{' '}
                  <a href={`mailto:${stegaClean(hero.email)}`} className="hover:text-primary">
                    {hero.email}
                  </a>
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="bg-surface">
        <div className="container-site space-y-6 py-16 md:py-20">
          <Resource card={page?.projects} button={donateButton} />
          {/* "View Our Gallery" buttons switched off for now: pass button={{label: card.buttonLabel, href: '/gallery'}} to bring them back. */}
          <Resource card={page?.institutions} button={null} />
          <Resource card={page?.infrastructure} button={null} />
          <Resource card={page?.constitution} button={null} />
        </div>
      </section>
    </>
  )
}

function Resource({card, button}: {card?: ResourceCard; button: {label: string; href: string} | null}) {
  if (!card?.heading) return null
  const external = button?.href.startsWith('http')
  return (
    <article className="rounded-xl border border-line bg-white p-6 md:p-12">
      {card.eyebrow && <p className="eyebrow">{card.eyebrow}</p>}
      <h2 className="mt-3 text-[1.75rem] leading-tight font-medium text-ink md:text-[2.25rem]">{card.heading}</h2>
      <RichText value={card.body} className="mt-4 max-w-[60rem] text-sm leading-relaxed text-body md:text-[0.9375rem]" />
      {button && (
        <Link
          href={button.href}
          className="btn btn-primary mt-6 min-h-11 px-6 text-sm"
          {...(external ? {target: '_blank', rel: 'noopener noreferrer'} : {})}
        >
          {button.label}
        </Link>
      )}
    </article>
  )
}
