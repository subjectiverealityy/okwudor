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
  guide
}`)

/** Next upcoming events. Past events are also hidden in the browser, in case the cached list is old. */
export const UPCOMING_EVENTS_QUERY = defineQuery(`*[_type == "event" && defined(startsAt) && dateTime(startsAt) > dateTime(now()) - 60*60*6]
  | order(startsAt asc)[0...$limit]{_id, _type, title, startsAt, location}`)
