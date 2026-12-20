import type {SanityImageObject} from 'next-sanity/image'
import type {PortableTextBlock} from 'sanity'

/** Hand-written shapes of the query results. Run `npm run typegen` later to generate them instead. */

export type SanityImage = SanityImageObject & {alt?: string}

export interface Card {
  title?: string
  text?: string
  /** Optional bulleted list under the text. */
  list?: string[]
}

export interface Contact {
  _key: string
  name?: string
  phone?: string
  email?: string
}

export interface SiteSettings {
  _id: string
  _type: 'siteSettings'
  siteName?: string
  description?: string
  logo?: SanityImage
  donate?: {label?: string; href?: string}
  contact?: {heading?: string; address?: string; contacts?: Contact[]}
  footerLinksHeading?: string
  copyright?: string
}

export interface HomePage {
  _id: string
  _type: 'homePage'
  hero?: {
    intro?: string
    title?: string
    outro?: string
    image?: SanityImage
    galleryButton?: string
    aboutButton?: string
  }
  events?: {eyebrow?: string; heading?: string; viewAllButton?: string; emptyText?: string}
  gallery?: {eyebrow?: string; heading?: string; buttonLabel?: string; photos?: (GalleryPhoto | null)[]}
  blog?: {eyebrow?: string; heading?: string; buttonLabel?: string}
  about?: {eyebrow?: string; heading?: string; text?: string; buttonLabel?: string}
  aboutZones?: {villages?: string}[] | null
  /** The Artisans card from the Resources page. */
  artisans?: ResourceCard | null
  directions?: EventsPage['directions'] | null
  latestPosts?: (PostSummary & {excerpt?: string})[]
  guide?: {
    eyebrow?: string
    heading?: string
    linkLabel?: string
    leadership?: Card
    about?: Card
    resources?: Card
    gallery?: Card
  }
}

export interface EventItem {
  _id: string
  _type: 'event'
  title?: string
  startsAt: string
  location?: string
  postSlug?: string | null
}

export type RichText = PortableTextBlock[]

interface DocBase {
  _id: string
  _type: string
}

export interface SectionHeader {
  eyebrow?: string
  heading?: string
}

export interface Person {
  _key: string
  name?: string
  role?: string
}

export interface EventsPage extends DocBase {
  hero?: {heading?: string; intro?: string; directionsLink?: string}
  emptyText?: string
  directions?: SectionHeader & {body?: RichText; town?: string; lga?: string; state?: string}
}

export interface AboutPage extends DocBase {
  hero?: SectionHeader & {image?: SanityImage; motto?: Card; vision?: Card; mission?: Card}
  story?: SectionHeader & {body?: RichText}
  structure?: SectionHeader & {
    intro?: string
    zonesHeading?: string
    zones?: {_key: string; name?: string; villagesTitle?: string; villages?: string}[]
  }
  notablePeople?: SectionHeader & {intro?: string; people?: {_key: string; name?: string; achievement?: string}[]}
}

export interface LeadershipPage extends DocBase {
  hero?: SectionHeader & {portrait?: SanityImage; process?: Card; past?: Card}
  officers?: SectionHeader & {people?: Person[]}
  committees?: {eyebrow?: string; intro?: string; list?: {_key: string; name?: string; members?: Person[]}[]}
  ugoeze?: SectionHeader & {portrait?: SanityImage}
  lolos?: SectionHeader & {text?: string; people?: Person[]}
  assembly?: SectionHeader & {
    people?: Person[]
    body?: RichText
    photo?: SanityImage
    photoCaption?: string
    photo2?: SanityImage
    photo2Caption?: string
    photo3?: SanityImage
    photo3Caption?: string
    zonalHeading?: string
    zonalChairmen?: Person[]
  }
  visit?: {heading?: string; text?: string; eventsButton?: string}
}

export interface BankAccount {
  _key: string
  accountName?: string
  bank?: string
  accountNumber?: string
}

export type ResourceCard = SectionHeader & {body?: RichText; buttonLabel?: string; bankAccounts?: BankAccount[]}

export interface ResourcesPage extends DocBase {
  hero?: SectionHeader & {intro?: string; contactHeading?: string}
  projects?: ResourceCard
  artisans?: ResourceCard
  institutions?: ResourceCard
  infrastructure?: ResourceCard
  constitution?: ResourceCard
}

export interface GalleryPhoto extends DocBase {
  caption?: string
  category?: string
  image?: SanityImage
}

export interface PostSummary extends DocBase {
  title?: string
  slug: string
  publishedAt?: string
}

export interface Post extends PostSummary {
  excerpt?: string
  body?: RichText
  older?: {title?: string; slug: string} | null
  newer?: {title?: string; slug: string} | null
}

export interface NotFoundPage extends DocBase, SectionHeader {
  text?: string
  homeButton?: string
  eventsButton?: string
  helpfulHeading?: string
  note?: string
  events?: Card & {buttonLabel?: string}
  resources?: Card & {buttonLabel?: string}
}
