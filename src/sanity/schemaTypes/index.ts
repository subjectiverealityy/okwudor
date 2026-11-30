import {event, faq, galleryImage, post} from './documents'
import {postBody, simpleRichText} from './objects/richText'
import {
  aboutPage,
  blogPage,
  eventsPage,
  faqPage,
  galleryPage,
  homePage,
  leadershipPage,
  notFoundPage,
  resourcesPage,
  siteSettings,
} from './singletons'

/** Page documents: exactly one of each, with a fixed ID equal to the type name. */
export const SINGLETONS = [
  {type: 'homePage', title: 'Home'},
  {type: 'eventsPage', title: 'Events'},
  {type: 'faqPage', title: 'FAQs'},
  {type: 'aboutPage', title: 'About'},
  {type: 'leadershipPage', title: 'Leadership'},
  {type: 'resourcesPage', title: 'Resources'},
  {type: 'galleryPage', title: 'Gallery'},
  {type: 'blogPage', title: 'Blog'},
  {type: 'notFoundPage', title: 'Page not found (404)'},
  {type: 'siteSettings', title: 'Site settings'},
] as const

export const SINGLETON_TYPES = new Set<string>(SINGLETONS.map((s) => s.type))

export const schemaTypes = [
  // Objects
  simpleRichText,
  postBody,
  // Pages
  siteSettings,
  homePage,
  eventsPage,
  faqPage,
  aboutPage,
  leadershipPage,
  resourcesPage,
  galleryPage,
  blogPage,
  notFoundPage,
  // Lists
  event,
  post,
  galleryImage,
  faq,
]
