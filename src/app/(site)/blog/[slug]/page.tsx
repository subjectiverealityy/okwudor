import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ChevronLeft, ChevronRight} from 'lucide-react'

import {PostBody} from '@/components/RichText'
import {cachedSanity, WithFetchOptions, type FetchOptions} from '@/sanity/live'
import {POST_QUERY, POST_SLUGS_QUERY} from '@/sanity/queries'
import type {Post} from '@/sanity/types'

const PLACEHOLDER = '__placeholder__'

export async function generateStaticParams() {
  const {data} = await cachedSanity({query: POST_SLUGS_QUERY, perspective: 'published', stega: false})
  const slugs = (data ?? []) as string[]
  // Cache Components needs at least one entry; the placeholder renders a 404.
  return slugs.length ? slugs.map((slug) => ({slug})) : [{slug: PLACEHOLDER}]
}

export async function generateMetadata({params}: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const {slug} = await params
  const {data} = await cachedSanity({query: POST_QUERY, params: {slug}, perspective: 'published', stega: false})
  const post = data as Post | null
  return post ? {title: post.title, description: post.excerpt} : {}
}

export default async function Page({params}: PageProps<'/blog/[slug]'>) {
  const {slug} = await params
  if (slug === PLACEHOLDER) notFound()
  return <WithFetchOptions>{(options) => <PostView slug={slug} options={options} />}</WithFetchOptions>
}

async function PostView({slug, options}: {slug: string; options: FetchOptions}) {
  const {data} = await cachedSanity({query: POST_QUERY, params: {slug}, ...options})
  const post = data as Post | null
  if (!post) notFound()

  return (
    <article className="bg-surface">
      <div className="container-site pt-6 pb-16 md:pb-20">
        <div className="mx-auto max-w-[45rem]">
          <h1 className="text-center text-[2.5rem] leading-[1.1] font-bold tracking-[-0.01em] text-ink md:text-[3.5rem]">
            {post.title}
          </h1>
          {post.publishedAt && (
            <p className="mt-3 text-center text-sm text-body">
              {new Intl.DateTimeFormat('en-GB', {dateStyle: 'long', timeZone: 'Africa/Lagos'}).format(new Date(post.publishedAt))}
            </p>
          )}
          <div className="mt-10">
            <PostBody value={post.body} />
          </div>

          {(post.newer || post.older) && (
            <nav aria-label="More posts" className="mt-12 flex items-center justify-between gap-6 text-[0.9375rem] font-medium text-ink">
              {post.newer ? (
                <Link href={`/blog/${post.newer.slug}`} className="inline-flex items-center gap-1 hover:text-primary">
                  <ChevronLeft className="size-4" aria-hidden />
                  {post.newer.title}
                </Link>
              ) : (
                <span />
              )}
              {post.older && (
                <Link href={`/blog/${post.older.slug}`} className="inline-flex items-center gap-1 hover:text-primary">
                  {post.older.title}
                  <ChevronRight className="size-4" aria-hidden />
                </Link>
              )}
            </nav>
          )}
        </div>
      </div>
    </article>
  )
}
