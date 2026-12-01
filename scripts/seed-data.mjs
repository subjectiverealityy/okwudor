/**
 * Starting content for the Sanity dataset, copied from the Framer site.
 * `images` lists the Framer image files; `buildDocuments` receives their Sanity asset IDs.
 */

import {pageDocuments} from './seed-pages.mjs'

const FRAMER = 'https://framerusercontent.com/images/'

export const images = {
  hero: {file: 'Ep8kKdrFsdO7C5ofDkXBsackXo.jpg', alt: 'Okwudor community leaders gathered in a hall'},
  logo: {file: 'qGXvORw6E7ZjzFYwAfVpDline1U.jpeg', alt: 'Okwudor Town logo'},
}

/** Gallery photos with the category they were filed under on the Framer site (best guess for the WhatsApp ones). */
export const gallery = [
  // Education
  ['nPTpaFhqsG3vEiAyGjJEpWcKzvU.jpg', 'Okwudor Secondary Technical School', 'education'],
  ['ZvSeaSiVSqPYwzNi4KClRrKLHu0.jpg', 'Ezeala College of Nursing, Okwudor', 'education'],
  ['GYZNwQQGXB8TD5q5bjtzXH0Tewg.jpg', 'Community School, Okwudor', 'education'],
  ['qMs8RejxLfpnGfRks3A5KhlfM.jpg', 'The famous Ulo Okwute at Central School, Okwudor', 'education'],
  // Religion
  ['sVkqExg6FkWkbzEheVoD1xVK8.jpg', "St. Paul's Catholic Parish, Okwudor", 'religion'],
  ['14zQWVxI2ehtAD7GRmrvKIURB8.jpg', 'Christ the King Parish, Okwudor', 'religion'],
  // Leadership
  ['rzvavrAkY5tWUuRiwcks527eI.jpg', 'Obi of Okwudor', 'leadership'],
  ['RRQasgerAaCd9nrlW3Sp8lQFQ.jpg', 'Obi of Okwudor and his wife', 'leadership'],
  ['3QaAKLNqlmAjrTVArgg2LS3u4Rg.jpg', "President of People's Assembly", 'leadership'],
  ['JkfPQqXxa2bKkj0nUBCMCa40Utc.jpg', 'Okwudor governance structure', 'leadership'],
  ['YcrCIqHAj28SrX8VeiPvU3gvY.jpg', 'Front view of the gate to the Palace of the Obi of Okwudor', 'leadership'],
  ['qkalIMcKIirKG1VmRbruGpzQY.jpg', 'Gate to the Palace and office of the Palace Secretary to the Obi of Okwudor', 'leadership'],
  // Others
  ['9n10usKKNL79CWiJrfN2avWmY.jpg', 'The famous Cashew Junction along Owerri-Orlu Road, Okwudor', 'others'],
  ['XVWU9kt6knI0Eh6l3C7rUbYkj6I.jpg', 'Primary Healthcare Centre, Okwudor', 'others'],
  ['4PEkGbz0W9BXOvsyFKtArgzN8.jpg', 'Primary Healthcare Centre, Okwudor', 'others'],
  ['ZFCovaoHeXEbT1wYn3BApVlKbY.jpg', 'Eke Market, Okwudor', 'others'],
  ['wRvkq8BTBaAA4Td3ue8SZDHMA.jpg', 'Vehicle sales company in Okwudor', 'others'],
  ['TevkQYlNMs7PbIcbdNHEWYR81k.jpg', 'A section of the cashew plantation in Okwudor', 'others'],
  ['0Gx4eLWLtyfvJjNWQdS12EfAgFk.jpg', 'The well-paved Orlu-Owerri expressway in Okwudor with street lights', 'others'],
  ['ZxVqdHZlXNoqGxKHjvzBtbWag.jpg', 'Solar-powered borehole serving Okwudor people', 'others'],
  // WhatsApp photos (no captions on Framer). Categories are a best guess: check them in the Studio.
  ['JoLm5yd2nXWTRAZ281rXJ1pI.jpeg', '', 'others'],
  ['nxsW33bWeL4EH61DOoIzd6jeYU.jpeg', '', 'others'],
  ['z840f6bopga1p1deiCGU05kvM4s.jpeg', '', 'others'],
  ['eeKkLcmhsnm8ceEBlC33fmIYMYM.jpeg', '', 'others'],
  ['ecb1WSTtTnpirxQT82dS4NJvLc.jpeg', '', 'events'],
  ['aK2ZliN7MwHGp19AwXE5Dibaieg.jpeg', '', 'events'],
  ['ANKcIFVUvflALHwTda6wbBDNnw.jpeg', '', 'events'],
  ['aUgOaG6thA78FEdEMNHy1KiQQo.jpeg', '', 'events'],
  ['Z9P64FCUXWGwMckeUmdkS6rDDo.jpeg', '', 'events'],
  ['H1yvvxP5maf61dlFNQvLZjwnzSM.jpeg', '', 'events'],
  ['7oRVwgBx7hxyoOai3HMzyZYqQP0.jpeg', '', 'events'],
  ['HjUaUHej8wQWXuzcLzERFUh7NiM.jpeg', '', 'events'],
  ['8Fz8XdU0F9eFQpzP9CoMtGglX8.jpeg', '', 'events'],
  ['EOgqo99eOP5wIxK1CAy65sQHM.jpeg', '', 'events'],
  // Screenshots of WhatsApp videos (they include the phone's video controls).
  ['Vn0XBXhUbArXleL09APMYaasTn0.jpeg', '', 'others'],
  ['dvax3GRuJ0uZFX82XqrvNVskYM.jpeg', '', 'others'],
].map(([file, caption, category]) => ({file, caption, category}))

export const framerUrl = (file) => FRAMER + file

const img = (assetId, alt) => (assetId ? {_type: 'image', asset: {_type: 'reference', _ref: assetId}, alt} : undefined)
const card = (title, text) => ({title, text})

/** @param {Record<string, string>} assets map of Framer file name -> Sanity asset ID */
export function buildDocuments(assets) {
  const a = (file) => assets[file]

  return [
    {
      _id: 'siteSettings',
      _type: 'siteSettings',
      siteName: 'Okwudor',
      logo: img(a(images.logo.file), images.logo.alt),
      description: 'Official website for Okwudor Town, Njaba LGA, Imo state, Nigeria',
      donate: {label: 'Make a Donation', href: '/resources'},
      contact: {
        heading: 'Get in Touch',
        address: 'Okwudor, Njaba LGA, Imo State, Nigeria',
        email: 'hello@opencirclegroup.org',
        phone: '(555) 123-4567',
      },
      footerLinksHeading: 'Learn More',
      copyright: 'Okwudor Community',
    },
    {
      _id: 'homePage',
      _type: 'homePage',
      hero: {
        intro: 'Welcome to the',
        title: 'Okwudor',
        outro: 'official website',
        image: img(a(images.hero.file), images.hero.alt),
        galleryButton: 'Upcoming Events',
        aboutButton: 'About Okwudor',
      },
      about: {
        eyebrow: 'About Okwudor',
        heading: 'Peace, Faith, Unity and Progress',
        text: 'Okwudor takes its name from the udo (trumpetia) that once covered the land. Today it is a community of zones, villages and kindreds in Njaba LGA, Imo State.',
        buttonLabel: 'Learn More',
      },
      events: {
        eyebrow: 'Save the date',
        heading: 'Upcoming Events',
        viewAllButton: 'View All Events',
        emptyText: 'There are no upcoming events right now. Please check back soon.',
      },
      gallery: {
        eyebrow: 'Gallery',
        heading: 'Life in Okwudor',
        buttonLabel: 'See the Gallery',
      },
      blog: {
        eyebrow: 'News',
        heading: 'From the Blog',
        buttonLabel: 'All Posts',
      },
      guide: {
        eyebrow: 'How can we help?',
        heading: 'Website Guide',
        linkLabel: 'Learn more',
        leadership: card('Leadership', "View Okwudor's leadership structure."),
        about: card('About Our Community', 'Learn about our community.'),
        resources: card('Resources & Donations', 'View community projects, infrastructure and useful resources.'),
        gallery: card('Community Gallery', 'See photos of events, people and places in Okwudor.'),
      },
    },
    {
      _id: 'event-new-yam-festival-2027',
      _type: 'event',
      title: 'New Yam Festival',
      startsAt: '2027-01-26T11:00:00.000Z', // 12:00 PM in Lagos
    },
    {
      _id: 'event-august-meeting-2026',
      _type: 'event',
      title: 'August Meeting',
      startsAt: '2026-08-05T06:00:00.000Z', // 7:00 AM in Lagos (already past, so it won't show)
    },
    ...gallery
      .filter((g) => a(g.file))
      .map((g) => ({
        _id: `gallery-${g.file.replace(/\.[a-z]+$/i, '')}`,
        _type: 'galleryImage',
        image: img(a(g.file), g.caption || undefined),
        caption: g.caption || undefined,
        category: g.category,
      })),
    ...pageDocuments(),
  ]
}
