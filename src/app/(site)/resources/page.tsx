import type {Metadata} from 'next'
import Link from 'next/link'
import {stegaClean} from 'next-sanity'

import {CopyButton} from '@/components/CopyButton'
import {RichText} from '@/components/RichText'
import {cachedSanity, WithFetchOptions, type FetchOptions} from '@/sanity/live'
import {RESOURCES_QUERY} from '@/sanity/queries'
import type {Contact, ResourceCard, ResourcesPage} from '@/sanity/types'

export const metadata: Metadata = {title: 'Resources'}

export default function Page() {
  return <WithFetchOptions>{(options) => <Resources options={options} />}</WithFetchOptions>
}

async function Resources({options}: {options: FetchOptions}) {
  const {data} = await cachedSanity({query: RESOURCES_QUERY, ...options})
  const {page, donateHref, contacts} = (data ?? {}) as {
    page?: ResourcesPage | null
    donateHref?: string
    contacts?: Contact[] | null
  }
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
          {contacts && contacts.length > 0 && (
            <div
              id="contact"
              className="mx-auto mt-10 max-w-[23.5rem] scroll-mt-28 rounded-xl bg-white px-6 py-6 text-[0.9375rem] font-medium text-ink"
            >
              {hero?.contactHeading && <p className="font-semibold">{hero.contactHeading}</p>}
              {contacts.map((c) => (
                <div key={c._key} className="mt-4">
                  {c.name && <p className="font-semibold text-primary">{c.name}</p>}
                  {c.phone && (
                    <p className="mt-1">
                      <a href={`tel:${stegaClean(c.phone).replace(/[^\d+]/g, '')}`} className="hover:text-primary">
                        {c.phone}
                      </a>
                    </p>
                  )}
                  {c.email && (
                    <p className="mt-1">
                      <a href={`mailto:${stegaClean(c.email)}`} className="wrap-anywhere hover:text-primary">
                        {c.email}
                      </a>
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-surface">
        <div className="container-site space-y-6 py-16 md:py-20">
          <Resource card={page?.projects} button={donateButton} />
          <Resource
            id="artisans"
            card={page?.artisans}
            button={page?.artisans?.buttonLabel ? {label: page.artisans.buttonLabel, href: '#contact'} : null}
          />
          {/* "View Our Gallery" buttons switched off for now: pass button={{label: card.buttonLabel, href: '/gallery'}} to bring them back. */}
          <Resource card={page?.institutions} button={null} />
          <Resource card={page?.infrastructure} button={null} />
          <Resource card={page?.constitution} button={null} />
        </div>
      </section>
    </>
  )
}

function Resource({
  card,
  button,
  id,
}: {
  card?: ResourceCard
  button: {label: string; href: string} | null
  id?: string
}) {
  if (!card?.heading) return null
  const external = button?.href.startsWith('http')
  return (
    <article id={id} className="scroll-mt-28 rounded-xl border border-line bg-white p-6 md:p-12">
      {card.eyebrow && <p className="eyebrow">{card.eyebrow}</p>}
      <h2 className="mt-3 text-[1.75rem] leading-tight font-medium text-ink md:text-[2.25rem]">{card.heading}</h2>
      <RichText value={card.body} className="mt-4 max-w-[60rem] text-sm leading-relaxed text-body md:text-[0.9375rem]" />
      {card.bankAccounts && card.bankAccounts.length > 0 && (
        <ul className="mt-6 grid max-w-[44rem] gap-4 sm:grid-cols-2">
          {card.bankAccounts.map((a) => (
            <li key={a._key} className="rounded-lg bg-surface-alt p-5">
              <p className="leading-tight font-semibold text-ink">{a.accountName}</p>
              <p className="text-sm text-body">{a.bank}</p>
              {a.accountNumber && (
                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="text-sm text-body">
                    Account number
                    <span className="block text-base leading-tight font-semibold tracking-wide text-ink tabular-nums">
                      {a.accountNumber}
                    </span>
                  </p>
                  <CopyButton text={stegaClean(a.accountNumber)} label={`Copy account number ${stegaClean(a.accountNumber)}`} />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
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
