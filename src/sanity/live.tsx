import 'server-only'

import {cookies, draftMode} from 'next/headers'
import {
  defineLive,
  resolvePerspectiveFromCookies,
  resolveVariantFromCookies,
  type LivePerspective,
  type StrictDefinedFetchType,
} from 'next-sanity/live'
import {Suspense, type ReactNode} from 'react'

import {client} from './client'

const token = process.env.SANITY_API_READ_TOKEN
if (!token) {
  throw new Error('Missing environment variable: SANITY_API_READ_TOKEN (a Viewer token)')
}

export const {sanityFetch, SanityLive} = defineLive({
  client,
  // Viewer-only token. It is shared with the browser while draft mode is on.
  serverToken: token,
  browserToken: token,
  strict: true,
})

/**
 * The app's one shared `'use cache'` boundary. `sanityFetch` tags the cache entry so
 * `<SanityLive />` can revalidate exactly the content that changed.
 */
export const cachedSanity: StrictDefinedFetchType = async (options) => {
  'use cache'
  return sanityFetch(options)
}

export interface FetchOptions {
  perspective: LivePerspective
  variant?: string
  stega: boolean
}

const PUBLISHED: FetchOptions = {perspective: 'published', stega: false}

async function getDraftFetchOptions(): Promise<FetchOptions> {
  const jar = await cookies()
  const perspective = await resolvePerspectiveFromCookies({cookies: jar})
  const variant = await resolveVariantFromCookies({cookies: jar})
  return {perspective: perspective ?? 'drafts', variant, stega: true}
}

/**
 * Renders `children` with the right fetch options: published content for visitors,
 * drafts + click-to-edit markers when the client is editing in the Presentation tool.
 * Cookies are only read in draft mode, so public pages stay fully cached.
 */
export async function WithFetchOptions({
  children,
  fallback = null,
}: {
  children: (options: FetchOptions) => ReactNode
  fallback?: ReactNode
}) {
  const {isEnabled} = await draftMode()
  if (!isEnabled) return children(PUBLISHED)

  return (
    <Suspense fallback={fallback}>
      <DraftOptions>{children}</DraftOptions>
    </Suspense>
  )
}

async function DraftOptions({children}: {children: (options: FetchOptions) => ReactNode}) {
  return children(await getDraftFetchOptions())
}
