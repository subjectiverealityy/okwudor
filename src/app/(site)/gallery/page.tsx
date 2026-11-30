import type {Metadata} from 'next'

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
  const {page, photos} = (data ?? {}) as {page?: SectionHeader | null; photos?: GalleryPhoto[]}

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
          <GalleryGrid photos={photos ?? []} />
        </div>
      </div>
    </section>
  )
}
