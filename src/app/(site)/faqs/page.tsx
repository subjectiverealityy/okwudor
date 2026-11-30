import type {Metadata} from 'next'
import {Plus} from 'lucide-react'

import {RichText} from '@/components/RichText'
import {cachedSanity, WithFetchOptions, type FetchOptions} from '@/sanity/live'
import {FAQ_PAGE_QUERY} from '@/sanity/queries'
import type {FaqItem, FaqPage} from '@/sanity/types'

export const metadata: Metadata = {title: 'FAQs'}

export default function Page() {
  return <WithFetchOptions>{(options) => <Faqs options={options} />}</WithFetchOptions>
}

async function Faqs({options}: {options: FetchOptions}) {
  const {data} = await cachedSanity({query: FAQ_PAGE_QUERY, ...options})
  const {page, faqs} = (data ?? {}) as {page?: FaqPage | null; faqs?: FaqItem[]}

  return (
    <section className="bg-surface">
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <h1 className="max-w-md text-[2.5rem] leading-[1.1] font-bold tracking-[-0.01em] text-ink md:text-5xl">
            {page?.heading}
          </h1>
          {page?.intro && <p className="text-lg leading-relaxed text-body md:text-[1.375rem] lg:pt-2">{page.intro}</p>}
        </div>

        {page?.listHeading && (
          <h2 className="mt-12 text-[1.75rem] leading-tight font-medium text-ink md:text-[2.25rem]">{page.listHeading}</h2>
        )}

        <div className="mt-5 space-y-2.5">
          {(faqs ?? []).map((faq) => (
            <details key={faq._id} className="group rounded-xl border border-line bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[0.9375rem] font-medium text-ink [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus
                  className="size-5 shrink-0 text-ink transition-transform group-open:rotate-45"
                  strokeWidth={1.75}
                  aria-hidden
                />
              </summary>
              <RichText value={faq.answer} className="px-5 pb-5 text-[0.9375rem] leading-relaxed text-body" />
            </details>
          ))}
          {!faqs?.length && <p className="text-body">Questions and answers will appear here soon.</p>}
        </div>
      </div>
    </section>
  )
}
