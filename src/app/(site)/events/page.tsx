import {notFound} from 'next/navigation'

// The Events page is switched off for now: /events shows the 404 page, and event links point to
// the upcoming events list on the home page (/#events). To bring it back, delete this function
// and uncomment the original page below.
export default function Page() {
  notFound()
}

// import type {Metadata} from 'next'
// import Link from 'next/link'
//
// import {EventList} from '@/components/EventList'
// import {cachedSanity, WithFetchOptions, type FetchOptions} from '@/sanity/live'
// import {EVENTS_PAGE_QUERY, UPCOMING_EVENTS_QUERY} from '@/sanity/queries'
// import type {EventItem, EventsPage} from '@/sanity/types'
//
// export const metadata: Metadata = {title: 'Events'}
//
// export default function Page() {
//   return <WithFetchOptions>{(options) => <Events options={options} />}</WithFetchOptions>
// }
//
// async function Events({options}: {options: FetchOptions}) {
//   const [{data: pageData}, {data: eventsData}] = await Promise.all([
//     cachedSanity({query: EVENTS_PAGE_QUERY, ...options}),
//     cachedSanity({query: UPCOMING_EVENTS_QUERY, params: {limit: 50}, ...options}),
//   ])
//   const page = pageData as EventsPage | null
//   const events = (eventsData ?? []) as EventItem[]
//   const {hero} = page ?? {}
//
//   return (
//     <>
//       <section className="bg-surface">
//         <div className="container-site py-16 md:py-20">
//           <div className="mx-auto max-w-[56.25rem]">
//             <h1 className="text-[2.75rem] leading-[1.05] font-bold tracking-[-0.01em] text-ink md:text-[4rem]">
//               {hero?.heading}
//             </h1>
//             {(hero?.intro || hero?.directionsLink) && (
//               <p className="mt-5 text-lg text-body">
//                 {hero?.intro}{' '}
//                 {hero?.directionsLink && (
//                   <Link href="/#directions" className="text-ink underline underline-offset-4 hover:text-primary">
//                     {hero.directionsLink}
//                   </Link>
//                 )}
//                 {hero?.directionsLink ? '.' : ''}
//               </p>
//             )}
//           </div>
//         </div>
//       </section>
//
//       <section className="bg-surface-alt">
//         <div className="container-site py-12 md:py-12">
//           <EventList events={events} emptyText={page?.emptyText} action="calendar" />
//         </div>
//       </section>
//     </>
//   )
// }
