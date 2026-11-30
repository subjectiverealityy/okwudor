import Link from 'next/link'
import {BookOpen, CalendarDays, CircleHelp, ShieldCheck, SearchX, type LucideIcon} from 'lucide-react'

import {cachedSanity} from '@/sanity/live'
import {NOT_FOUND_QUERY} from '@/sanity/queries'
import type {Card, NotFoundPage} from '@/sanity/types'

// 404s always show published content (no click-to-edit here: the Studio previews real pages).
export default async function NotFound() {
  const {data} = await cachedSanity({query: NOT_FOUND_QUERY, perspective: 'published', stega: false})
  const page = data as NotFoundPage | null

  return (
    <>
      <section className="bg-surface">
        <div className="container-site py-16 md:py-24">
          <div className="mx-auto max-w-[56.25rem]">
            <p className="eyebrow flex items-center gap-2">
              <SearchX className="size-4" aria-hidden />
              {page?.eyebrow || 'Page not found'}
            </p>
            <p className="mt-4 text-xl font-bold text-primary">404</p>
            <h1 className="mt-2 max-w-xl text-[2.5rem] leading-[1.1] font-bold tracking-[-0.01em] text-ink md:text-[3.5rem]">
              {page?.heading || 'We couldn’t find that page.'}
            </h1>
            {page?.text && <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-body">{page.text}</p>}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/" className="btn btn-primary">
                {page?.homeButton || 'Go home'}
              </Link>
              {page?.eventsButton && (
                <Link href="/events" className="btn btn-outline">
                  {page.eventsButton}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {page?.helpfulHeading && (
        <section className="bg-surface-alt">
          <div className="container-site py-14 md:py-20">
            <h2 className="text-[1.75rem] leading-tight font-semibold text-ink md:text-[2.25rem]">{page.helpfulHeading}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <HelpCard card={page.events} href="/events" icon={CalendarDays} />
              <HelpCard card={page.faqs} href="/faqs" icon={CircleHelp} />
              <HelpCard card={page.resources} href="/resources" icon={BookOpen} />
            </div>
            {page.note && (
              <p className="mt-6 flex items-center gap-3 rounded-xl border border-line bg-[#e7e8f2]/60 px-5 py-4 text-sm text-ink">
                <ShieldCheck className="size-5 shrink-0 text-primary" aria-hidden />
                {page.note}
              </p>
            )}
          </div>
        </section>
      )}
    </>
  )
}

function HelpCard({card, href, icon: Icon}: {card?: Card & {buttonLabel?: string}; href: string; icon: LucideIcon}) {
  if (!card?.title) return null
  return (
    <div className="flex flex-col rounded-xl bg-white p-6">
      <span className="grid size-11 place-items-center rounded-lg bg-surface-alt text-primary">
        <Icon className="size-5" strokeWidth={1.75} aria-hidden />
      </span>
      <h3 className="mt-5 text-lg font-semibold text-ink">{card.title}</h3>
      {card.text && <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{card.text}</p>}
      {card.buttonLabel && (
        <Link href={href} className="btn btn-outline mt-5 min-h-11 self-start px-5 text-sm">
          {card.buttonLabel}
        </Link>
      )}
    </div>
  )
}
