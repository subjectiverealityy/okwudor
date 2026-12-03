import type {Metadata} from 'next'
import {draftMode} from 'next/headers'
import {VisualEditing} from 'next-sanity/visual-editing'
import type {ReactNode} from 'react'

import {DisableDraftMode} from '@/components/DisableDraftMode'
import {Footer} from '@/components/Footer'
import {Header} from '@/components/Header'
import {siteUrl} from '@/lib/site'
import {cachedSanity, SanityLive, WithFetchOptions, type FetchOptions} from '@/sanity/live'
import {SETTINGS_QUERY} from '@/sanity/queries'
import type {SiteSettings} from '@/sanity/types'

export async function generateMetadata(): Promise<Metadata> {
  const {data} = await cachedSanity({query: SETTINGS_QUERY, perspective: 'published', stega: false})
  const settings = data as SiteSettings | null
  const name = settings?.siteName || 'Okwudor'
  return {
    metadataBase: new URL(siteUrl),
    title: {default: `${name} | Official Website`, template: `%s | ${name}`},
    description: settings?.description,
    openGraph: {type: 'website', siteName: name, locale: 'en_NG'},
    twitter: {card: 'summary_large_image'},
  }
}

export default async function SiteLayout({children}: LayoutProps<'/'>) {
  const {isEnabled: isDraftMode} = await draftMode()

  return (
    <>
      <WithFetchOptions>{(options) => <SiteChrome options={options}>{children}</SiteChrome>}</WithFetchOptions>
      <SanityLive includeDrafts={isDraftMode} />
      {isDraftMode && (
        <>
          <VisualEditing />
          <DisableDraftMode />
        </>
      )}
    </>
  )
}

async function SiteChrome({options, children}: {options: FetchOptions; children: ReactNode}) {
  const {data} = await cachedSanity({query: SETTINGS_QUERY, ...options})
  const settings = data as SiteSettings | null

  return (
    <>
      <Header settings={settings} editing={options.stega} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} editing={options.stega} />
    </>
  )
}
