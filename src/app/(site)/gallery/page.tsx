import type {Metadata} from 'next'
import {stegaClean} from 'next-sanity'

import {GalleryGrid} from '@/components/GalleryGrid'
import {cachedSanity, WithFetchOptions, type FetchOptions} from '@/sanity/live'
import {GALLERY_QUERY} from '@/sanity/queries'
import type {GalleryPhoto, SectionHeader} from '@/sanity/types'

export const metadata: Metadata = {title: 'Gallery'}

export default function Page() {
  return <WithFetchOptions>{(options) => <Gallery options={options} />}</WithFetchOptions>
}

async function Gallery({options}: {options: FetchOptions}) {
  const {data} = await cachedSanity({query: GALLERY_QUERY, ...options})
  const {page, order, photos} = (data ?? {}) as {
    page?: SectionHeader | null
    order?: string[] | null
    photos?: GalleryPhoto[]
  }
  // Photos placed in the Studio's "Photo order" list come first, in that order; the rest stay newest first.
  const rank = new Map((order ?? []).map((id, i) => [stegaClean(id), i]))
  const unranked = rank.size
  const sorted = [...(photos ?? [])].sort(
    (a, b) => (rank.get(stegaClean(a._id)) ?? unranked) - (rank.get(stegaClean(b._id)) ?? unranked),
  )

  return (
    <section className="bg-primary">
      <div className="container-site py-14 md:py-[4.5rem]">
        <div className="text-center">
          {page?.eyebrow && <p className="eyebrow text-mint">{page.eyebrow}</p>}
          <h1 className="mx-auto mt-4 max-w-xl text-[2.5rem] leading-[1.1] font-bold tracking-[-0.01em] text-white md:text-5xl">
            {page?.heading}
          </h1>
        </div>
        <div className="mt-10 md:mt-12">
          <GalleryGrid photos={sorted} />
        </div>
      </div>
    </section>
  )
}
