import Link from 'next/link'
import {ArrowRight, BookOpen, ClipboardCheck, Handshake, HeartHandshake, type LucideIcon} from 'lucide-react'

import {EventList} from '@/components/EventList'
import {SanityImage} from '@/components/SanityImage'
import {editAttr} from '@/sanity/dataAttribute'
import {cachedSanity, WithFetchOptions, type FetchOptions} from '@/sanity/live'
import {HOME_QUERY, UPCOMING_EVENTS_QUERY} from '@/sanity/queries'
import type {Card, EventItem, HomePage} from '@/sanity/types'

export default function Page() {
  return <WithFetchOptions>{(options) => <Home options={options} />}</WithFetchOptions>
}

async function Home({options}: {options: FetchOptions}) {
  const [{data: pageData}, {data: eventsData}] = await Promise.all([
    cachedSanity({query: HOME_QUERY, ...options}),
    cachedSanity({query: UPCOMING_EVENTS_QUERY, params: {limit: 3}, ...options}),
  ])
  const page = pageData as HomePage | null
  const events = (eventsData ?? []) as EventItem[]
  const editing = options.stega
  const {hero, events: eventsSection, guide} = page ?? {}

  return (
    <>
      {/* Hero */}
      <section className="bg-surface">
        <div className="container-site grid items-center gap-10 py-14 md:gap-12 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-[7.5rem]">
          <div>
            <p className="text-2xl leading-tight font-semibold text-ink md:text-[1.75rem] lg:text-[1.8rem]">{hero?.intro}</p>
            <h1 className="mt-1 text-5xl leading-[1.05] font-bold tracking-[-0.01em] text-ink md:text-6xl lg:text-[3.75rem]">
              {hero?.title}
            </h1>
            {hero?.motto && <p className="mt-5 text-[1.0625rem] text-body">{hero.motto}</p>}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {hero?.faqButton && (
                <Link href="/faqs" className="btn btn-primary">
                  {hero.faqButton}
                </Link>
              )}
              {hero?.galleryButton && (
                <Link href="/gallery" className="btn btn-outline">
                  {hero.galleryButton}
                </Link>
              )}
            </div>
          </div>
          <div
            className="relative aspect-[3/2] w-full overflow-hidden bg-surface-alt lg:aspect-[516/351]"
            data-sanity={editAttr(page, 'hero.image', editing)}
          >
            <SanityImage
              image={hero?.image}
              fill
              preload
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="bg-white">
        <div className="container-site py-16 md:py-[4.75rem]">
          {eventsSection?.eyebrow && <p className="eyebrow">{eventsSection.eyebrow}</p>}
          <h2 className="mt-3 text-[2.25rem] leading-tight font-semibold text-ink md:text-5xl">{eventsSection?.heading}</h2>
          {eventsSection?.viewAllButton && (
            <Link href="/events" className="btn btn-outline mt-6 min-h-11 px-5 text-sm">
              {eventsSection.viewAllButton}
            </Link>
          )}
          <div className="mt-6">
            <EventList events={events} emptyText={eventsSection?.emptyText} />
          </div>
        </div>
      </section>

      {/* Website guide */}
      <section className="bg-surface-alt">
        <div className="container-site py-16 md:py-[5.5rem]">
          <div className="text-center">
            {guide?.eyebrow && <p className="eyebrow">{guide.eyebrow}</p>}
            <h2 className="mt-3 text-[2.25rem] leading-tight font-semibold text-ink md:text-5xl">{guide?.heading}</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <GuideCard card={guide?.leadership} href="/leadership" icon={Handshake} linkLabel={guide?.linkLabel} />
            <GuideCard card={guide?.faqs} href="/faqs" icon={ClipboardCheck} linkLabel={guide?.linkLabel} />
            <GuideCard card={guide?.about} href="/about" icon={HeartHandshake} linkLabel={guide?.linkLabel} />
            <GuideCard card={guide?.resources} href="/resources" icon={BookOpen} linkLabel={guide?.linkLabel} />
          </div>
        </div>
      </section>
    </>
  )
}

function GuideCard({card, href, icon: Icon, linkLabel}: {card?: Card; href: string; icon: LucideIcon; linkLabel?: string}) {
  if (!card?.title) return null
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-xl bg-white p-7 transition-shadow hover:shadow-[0_12px_32px_-16px_rgb(41_51_119/0.35)] md:p-8"
    >
      <span className="grid size-[3.25rem] place-items-center rounded-lg bg-surface-alt text-primary">
        <Icon className="size-[1.375rem]" strokeWidth={1.75} aria-hidden />
      </span>
      <h3 className="mt-6 text-[1.375rem] font-medium text-ink">{card.title}</h3>
      {card.text && <p className="mt-2 text-[0.9375rem] leading-relaxed text-body">{card.text}</p>}
      <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-bold tracking-[0.12em] text-ink uppercase group-hover:text-primary">
        {linkLabel || 'Learn more'}
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} aria-hidden />
      </span>
    </Link>
  )
}
