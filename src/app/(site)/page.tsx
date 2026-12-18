import Link from 'next/link'
import {ArrowRight, BookOpen, Hammer, Handshake, Images, HeartHandshake, type LucideIcon} from 'lucide-react'

// import {zoneStats} from '@/components/blocks' // for the number cards in the About teaser (switched off)
import {Directions} from '@/components/Directions'
import {EventList} from '@/components/EventList'
import {PhotoGrid} from '@/components/PhotoGrid'
import {SanityImage} from '@/components/SanityImage'
import {editAttr} from '@/sanity/dataAttribute'
import {cachedSanity, WithFetchOptions, type FetchOptions} from '@/sanity/live'
import {HOME_QUERY, UPCOMING_EVENTS_QUERY} from '@/sanity/queries'
import type {Card, EventItem, GalleryPhoto, HomePage} from '@/sanity/types'

export default function Page() {
  return <WithFetchOptions>{(options) => <Home options={options} />}</WithFetchOptions>
}

async function Home({options}: {options: FetchOptions}) {
  const [{data: pageData}, {data: eventsData}] = await Promise.all([
    cachedSanity({query: HOME_QUERY, ...options}),
    cachedSanity({query: UPCOMING_EVENTS_QUERY, params: {limit: 5}, ...options}),
  ])
  const page = pageData as HomePage | null
  const events = (eventsData ?? []) as EventItem[]
  const editing = options.stega
  const {hero, events: eventsSection, gallery, blog, about, guide} = page ?? {}
  // const stats = zoneStats(page?.aboutZones ?? []) // for the number cards in the About teaser (switched off)
  const galleryPhotos = (gallery?.photos ?? []).filter((p): p is GalleryPhoto => Boolean(p?.image?.asset))
  const posts = page?.latestPosts ?? []
  const heroDims = (hero?.image?.asset as {metadata?: {dimensions?: {width: number; height: number}}} | undefined)?.metadata
    ?.dimensions

  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden bg-surface">
        <div className="container-site grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <h1>
              {hero?.intro && (
                <span className="block text-sm font-semibold tracking-[0.18em] text-body uppercase md:text-base">{hero.intro} </span>
              )}
              <span className="mt-3 block text-[3.75rem] leading-[0.95] font-bold tracking-[-0.03em] text-primary sm:text-[5rem] lg:text-[6rem]">
                {hero?.title}
              </span>
              {hero?.outro && (
                <span className="mt-4 block text-sm font-semibold tracking-[0.18em] text-body uppercase md:text-base"> {hero.outro}</span>
              )}
            </h1>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              {hero?.galleryButton && (
                <Link href="#events" className="btn btn-primary">
                  {hero.galleryButton}
                </Link>
              )}
              {hero?.aboutButton && (
                <Link href="/about" className="btn btn-outline">
                  {hero.aboutButton}
                </Link>
              )}
            </div>
          </div>
          {hero?.image?.asset && (
            <div data-sanity={editAttr(page, 'hero.image', editing)}>
              <SanityImage
                image={hero.image}
                width={heroDims?.width ?? 1200}
                height={heroDims?.height ?? 800}
                preload
                sizes="(min-width: 1024px) 560px, 100vw"
                className="relative h-auto w-full rounded-2xl shadow-[0_24px_48px_-24px_rgb(41_51_119/0.45)]"
              />
            </div>
          )}
        </div>
      </section>

      {/* About teaser */}
      {about?.heading && (
        <section className="bg-primary text-white">
          {/* With the number cards back, add lg:grid-cols-[1.2fr_1fr] lg:gap-16 here. */}
          <div className="container-site grid items-center gap-10 py-14 md:py-16">
            <div>
              {about.eyebrow && <p className="eyebrow text-white/70">{about.eyebrow}</p>}
              <h2 className="mt-3 text-[2rem] leading-tight font-semibold md:text-[2.5rem]">{about.heading}</h2>
              {about.text && <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-white/80">{about.text}</p>}
              {about.buttonLabel && (
                <Link href="/about" className="btn btn-outline mt-7">
                  {about.buttonLabel}
                  <ArrowRight className="size-4" strokeWidth={2.25} aria-hidden />
                </Link>
              )}
            </div>
            {/* Number cards switched off for now.
            {stats.length > 0 && (
              <dl className="grid grid-cols-2 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse rounded-xl bg-white/8 p-6">
                    <dt className="mt-2 text-sm font-medium text-white/70">{s.label}</dt>
                    <dd className="text-5xl leading-none font-bold md:text-6xl">{s.value}</dd>
                  </div>
                ))}
              </dl>
            )} */}
          </div>
        </section>
      )}

      {/* Website guide */}
      <section className="bg-surface-alt">
        <div className="container-site py-16 md:py-[5.5rem]">
          <div className="text-center">
            {guide?.eyebrow && <p className="eyebrow">{guide.eyebrow}</p>}
            <h2 className="mt-3 text-[2.25rem] leading-tight font-semibold text-ink md:text-5xl">{guide?.heading}</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <GuideCard card={guide?.leadership} href="/leadership" icon={Handshake} linkLabel={guide?.linkLabel} />
            <GuideCard card={guide?.about} href="/about" icon={HeartHandshake} linkLabel={guide?.linkLabel} />
            <GuideCard card={guide?.resources} href="/resources" icon={BookOpen} linkLabel={guide?.linkLabel} />
            <GuideCard card={guide?.gallery} href="/gallery" icon={Images} linkLabel={guide?.linkLabel} />
            <GuideCard
              card={guide?.artisans}
              href="/resources#artisans"
              icon={Hammer}
              linkLabel={guide?.linkLabel}
              badge={guide?.artisans?.badge}
              className="md:col-span-2"
            />
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section id="events" className="scroll-mt-24 bg-white">
        <div className="container-site py-16 md:py-[4.75rem]">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              {eventsSection?.eyebrow && <p className="eyebrow">{eventsSection.eyebrow}</p>}
              <h2 className="mt-3 text-[2.25rem] leading-tight font-semibold text-ink md:text-5xl">{eventsSection?.heading}</h2>
            </div>
            {/* Events page switched off for now.
            {eventsSection?.viewAllButton && (
              <Link href="/events" className="btn btn-outline min-h-11 shrink-0 self-start px-5 text-sm md:self-auto">
                {eventsSection.viewAllButton}
              </Link>
            )} */}
          </div>
          <div className="mt-6 md:mt-8">
            <EventList events={events} emptyText={eventsSection?.emptyText} />
          </div>
        </div>
      </section>

      <Directions directions={page?.directions ?? undefined} className="bg-surface-alt" />

      {/* Gallery preview */}
      {galleryPhotos.length > 0 && (
        <section className="bg-primary text-white">
          <div className="container-site py-16 md:py-[4.75rem]">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                {gallery?.eyebrow && <p className="eyebrow text-white/70">{gallery.eyebrow}</p>}
                {gallery?.heading && (
                  <h2 className="mt-3 text-[2.25rem] leading-tight font-semibold md:text-5xl">{gallery.heading}</h2>
                )}
              </div>
              {gallery?.buttonLabel && (
                <Link href="/gallery" className="btn btn-outline min-h-11 shrink-0 self-start px-5 text-sm md:self-auto">
                  {gallery.buttonLabel}
                </Link>
              )}
            </div>
            <PhotoGrid photos={galleryPhotos} sizes="(min-width: 768px) 340px, 45vw" dark className="mt-8" />
          </div>
        </section>
      )}

      {/* Latest blog posts */}
      {blog?.heading && posts.length > 0 && (
        <section className={galleryPhotos.length > 0 || page?.directions?.heading ? 'bg-white' : 'bg-surface-alt'}>
          <div className="container-site py-16 md:py-19">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                {blog.eyebrow && <p className="eyebrow">{blog.eyebrow}</p>}
                <h2 className="mt-3 text-[2.25rem] leading-tight font-semibold text-ink md:text-5xl">{blog.heading}</h2>
              </div>
              {blog.buttonLabel && (
                <Link href="/blog" className="btn btn-outline min-h-11 shrink-0 self-start px-5 text-sm md:self-auto">
                  {blog.buttonLabel}
                </Link>
              )}
            </div>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {posts.map((post) => (
                <li key={post._id}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex h-full flex-col rounded-xl border border-line bg-white p-6 transition-shadow hover:shadow-[0_12px_32px_-16px_rgb(41_51_119/0.35)]"
                  >
                    {post.publishedAt && (
                      <p className="text-sm text-body">
                        {new Intl.DateTimeFormat('en-GB', {dateStyle: 'long', timeZone: 'Africa/Lagos'}).format(
                          new Date(post.publishedAt),
                        )}
                      </p>
                    )}
                    <h3 className="mt-2 text-lg leading-snug font-semibold text-ink group-hover:text-primary">{post.title}</h3>
                    {post.excerpt && (
                      <p className="mt-2 line-clamp-3 flex-1 text-[0.9375rem] leading-relaxed text-body">{post.excerpt}</p>
                    )}
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-bold tracking-[0.12em] text-ink uppercase group-hover:text-primary">
                      Read more
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}

function GuideCard({
  card,
  href,
  icon: Icon,
  linkLabel,
  badge,
  className = '',
}: {
  card?: Card
  href: string
  icon: LucideIcon
  linkLabel?: string
  /** Small pill beside the icon, e.g. "Coming soon". */
  badge?: string
  className?: string
}) {
  if (!card?.title) return null
  return (
    <Link
      href={href}
      className={`group flex flex-col rounded-xl bg-white p-7 transition-shadow hover:shadow-[0_12px_32px_-16px_rgb(41_51_119/0.35)] md:p-8 ${className}`}
    >
      <span className="flex items-center justify-between gap-3">
        <span className="grid size-[3.25rem] place-items-center rounded-lg bg-surface-alt text-primary">
          <Icon className="size-[1.375rem]" strokeWidth={1.75} aria-hidden />
        </span>
        {badge && (
          <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold tracking-[0.08em] text-white uppercase">
            {badge}
          </span>
        )}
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
