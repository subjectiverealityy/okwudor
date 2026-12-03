import type {MetadataRoute} from 'next'

import {siteUrl} from '@/lib/site'
import {cachedSanity} from '@/sanity/live'
import {SITEMAP_POSTS_QUERY} from '@/sanity/queries'

// Add '/events' back here when the Events page is switched on again.
const PAGES = ['', '/about', '/leadership', '/resources', '/gallery', '/blog']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const {data} = await cachedSanity({query: SITEMAP_POSTS_QUERY, perspective: 'published', stega: false})
  const posts = (data ?? []) as {slug: string; updatedAt: string}[]

  return [
    ...PAGES.map((path) => ({url: `${siteUrl}${path}`})),
    ...posts.map((post) => ({url: `${siteUrl}/blog/${post.slug}`, lastModified: post.updatedAt})),
  ]
}
