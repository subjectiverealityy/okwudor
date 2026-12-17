import type {Metadata} from 'next'
import localFont from 'next/font/local'

import {siteUrl} from '@/lib/site'

import './globals.css'

// Lets every route, including the Studio and the 404 page, build full social preview image links.
export const metadata: Metadata = {metadataBase: new URL(siteUrl)}

// Figtree (SIL Open Font License), self-hosted so builds don't depend on Google Fonts.
const figtree = localFont({
  variable: '--font-figtree',
  display: 'swap',
  weight: '300 900',
  src: './fonts/figtree-latin-wght-normal.woff2',
})

export default function RootLayout({children}: LayoutProps<'/'>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  )
}
