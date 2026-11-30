import type {SanityImageObject} from 'next-sanity/image'
import type {PortableTextBlock} from 'sanity'

/** Hand-written shapes of the query results. Run `npm run typegen` later to generate them instead. */

export type SanityImage = SanityImageObject & {alt?: string}

export interface Card {
  title?: string
  text?: string
}

export interface SiteSettings {
  _id: string
  _type: 'siteSettings'
  siteName?: string
  description?: string
  logo?: SanityImage
  donate?: {label?: string; href?: string}
  contact?: {heading?: string; address?: string; email?: string; phone?: string}
  footerLinksHeading?: string
  copyright?: string
}

export interface HomePage {
  _id: string
  _type: 'homePage'
  hero?: {
    intro?: string
    title?: string
    motto?: string
    image?: SanityImage
    faqButton?: string
    galleryButton?: string
  }
  events?: {eyebrow?: string; heading?: string; viewAllButton?: string; emptyText?: string}
  guide?: {
    eyebrow?: string
    heading?: string
    linkLabel?: string
    leadership?: Card
    faqs?: Card
    about?: Card
    resources?: Card
  }
}

export interface EventItem {
  _id: string
  _type: 'event'
  title?: string
  startsAt: string
  location?: string
}

export type RichText = PortableTextBlock[]
