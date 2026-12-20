import {defineQuery} from 'next-sanity'

const IMAGE = /* groq */ `{
  ...,
  asset->{_id, url, metadata{lqip, dimensions}}
}`

export const SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  _id, _type, siteName, description, logo${IMAGE}, donate, contact, footerLinksHeading, copyright
}`)

export const HOME_QUERY = defineQuery(`*[_id == "homePage"][0]{
  _id, _type,
  hero{..., image${IMAGE}},
  events,
  gallery{..., "photos": photos[]->{_id, _type, caption, image${IMAGE}}},
  blog,
  about,
  guide,
  "aboutZones": *[_id == "aboutPage"][0].structure.zones[]{villages},
  "directions": *[_id == "eventsPage"][0].directions,
  "artisans": *[_id == "resourcesPage"][0].artisans,
  "latestPosts": *[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0...3]{
    _id, _type, title, "slug": slug.current, publishedAt, excerpt
  }
}`)

/** Next upcoming events. Past events are also hidden in the browser, in case the cached list is old. */
export const UPCOMING_EVENTS_QUERY = defineQuery(`*[_type == "event" && defined(startsAt) && dateTime(startsAt) > dateTime(now()) - 60*60*24]
  | order(startsAt asc)[0...$limit]{_id, _type, title, startsAt, location, "postSlug": post->slug.current}`)

export const EVENTS_PAGE_QUERY = defineQuery(`*[_id == "eventsPage"][0]`)

export const ABOUT_QUERY = defineQuery(`*[_id == "aboutPage"][0]{
  ...,
  hero{..., image${IMAGE}}
}`)

export const LEADERSHIP_QUERY = defineQuery(`*[_id == "leadershipPage"][0]{
  ...,
  hero{..., portrait${IMAGE}},
  ugoeze{..., portrait${IMAGE}},
  assembly{..., photo${IMAGE}, photo2${IMAGE}, photo3${IMAGE}}
}`)

export const RESOURCES_QUERY = defineQuery(`{
  "page": *[_id == "resourcesPage"][0],
  "donateHref": *[_id == "siteSettings"][0].donate.href,
  "contacts": *[_id == "siteSettings"][0].contact.contacts
}`)

export const GALLERY_QUERY = defineQuery(`{
  "page": *[_id == "galleryPage"][0]{eyebrow, heading},
  "order": *[_id == "galleryPage"][0].photoOrder[]._ref,
  "photos": *[_type == "galleryImage" && defined(image.asset)] | order(_createdAt desc){
    _id, _type, caption, category, _createdAt, image${IMAGE}
  }
}`)

export const BLOG_QUERY = defineQuery(`{
  "page": *[_id == "blogPage"][0],
  "posts": *[_type == "post" && defined(slug.current)] | order(publishedAt desc){_id, _type, title, "slug": slug.current, publishedAt}
}`)

export const POST_QUERY = defineQuery(`*[_type == "post" && slug.current == $slug][0]{
  _id, _type, title, "slug": slug.current, publishedAt, excerpt,
  body[]{..., _type == "image" => {..., asset->{_id, url, metadata{lqip, dimensions}}}},
  "older": *[_type == "post" && defined(slug.current) && publishedAt < ^.publishedAt] | order(publishedAt desc)[0]{title, "slug": slug.current},
  "newer": *[_type == "post" && defined(slug.current) && publishedAt > ^.publishedAt] | order(publishedAt asc)[0]{title, "slug": slug.current}
}`)

export const SITEMAP_POSTS_QUERY = defineQuery(
  `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){"slug": slug.current, "updatedAt": _updatedAt}`,
)

export const LOGO_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  siteName,
  "logo": logo.asset->{url, "width": metadata.dimensions.width, "height": metadata.dimensions.height}
}`)

export const POST_SLUGS_QUERY = defineQuery(`*[_type == "post" && defined(slug.current)].slug.current`)

export const NOT_FOUND_QUERY = defineQuery(`*[_id == "notFoundPage"][0]`)
