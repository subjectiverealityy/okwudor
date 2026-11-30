import type {Metadata} from 'next'
import Link from 'next/link'

import {cachedSanity, WithFetchOptions, type FetchOptions} from '@/sanity/live'
import {BLOG_QUERY} from '@/sanity/queries'
import type {PostSummary} from '@/sanity/types'

export const metadata: Metadata = {title: 'Blog'}

export default function Page() {
  return <WithFetchOptions>{(options) => <Blog options={options} />}</WithFetchOptions>
}

async function Blog({options}: {options: FetchOptions}) {
  const {data} = await cachedSanity({query: BLOG_QUERY, ...options})
  const {page, posts} = (data ?? {}) as {page?: {heading?: string; emptyText?: string} | null; posts?: PostSummary[]}

  return (
    <section className="bg-surface">
      <div className="container-site pt-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-[45rem]">
          <h1 className="text-[2.75rem] leading-[1.1] font-bold tracking-[-0.01em] text-ink md:text-[3.5rem]">
            {page?.heading}
          </h1>
          {posts?.length ? (
            <ul className="mt-6 space-y-3">
              {posts.map((post) => (
                <li key={post._id}>
                  <Link href={`/blog/${post.slug}`} className="text-[0.9375rem] font-semibold text-ink hover:text-primary">
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-body">{page?.emptyText || 'Posts will appear here soon.'}</p>
          )}
        </div>
      </div>
    </section>
  )
}
