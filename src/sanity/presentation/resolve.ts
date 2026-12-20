import {defineDocuments, defineLocations, type PresentationPluginOptions} from 'sanity/presentation'

/** Tells the Presentation tool which page(s) each document appears on. */
export const resolve: PresentationPluginOptions['resolve'] = {
  mainDocuments: defineDocuments([
    {route: '/', filter: `_id == "homePage"`},
    {route: '/events', filter: `_id == "eventsPage"`},
    {route: '/about', filter: `_id == "aboutPage"`},
    {route: '/leadership', filter: `_id == "leadershipPage"`},
    {route: '/resources', filter: `_id == "resourcesPage"`},
    {route: '/gallery', filter: `_id == "galleryPage"`},
    {route: '/blog', filter: `_id == "blogPage"`},
    {route: '/blog/:slug', filter: `_type == "post" && slug.current == $slug`},
  ]),
  locations: {
    homePage: defineLocations({message: 'This page', locations: [{title: 'Home', href: '/'}]}),
    siteSettings: defineLocations({
      message: 'Used on every page (header and footer)',
      locations: [
        {title: 'Home', href: '/'},
        {title: 'Resources (contact box)', href: '/resources'},
      ],
    }),
    event: defineLocations({
      select: {title: 'title'},
      resolve: (doc) => ({
        locations: [
          {title: 'Home', href: '/'},
          {title: 'Events', href: '/events'},
        ],
        message: doc?.title ? undefined : 'Untitled event',
      }),
    }),
    eventsPage: defineLocations({
      locations: [
        {title: 'Events', href: '/events'},
        {title: 'Home (directions section)', href: '/'},
      ],
    }),
    aboutPage: defineLocations({
      locations: [
        {title: 'About', href: '/about'},
        {title: 'Home (zone and village numbers)', href: '/'},
      ],
    }),
    leadershipPage: defineLocations({locations: [{title: 'Leadership', href: '/leadership'}]}),
    resourcesPage: defineLocations({
      locations: [
        {title: 'Resources', href: '/resources'},
        {title: 'Home (Artisans card)', href: '/'},
      ],
    }),
    galleryPage: defineLocations({locations: [{title: 'Gallery', href: '/gallery'}]}),
    galleryImage: defineLocations({
      locations: [
        {title: 'Gallery', href: '/gallery'},
        {title: 'Home (if picked for the preview)', href: '/'},
      ],
    }),
    blogPage: defineLocations({locations: [{title: 'Blog', href: '/blog'}]}),
    post: defineLocations({
      select: {title: 'title', slug: 'slug.current'},
      resolve: (doc) => ({
        locations: [
          {title: doc?.title || 'Untitled post', href: `/blog/${doc?.slug}`},
          {title: 'Blog', href: '/blog'},
        ],
      }),
    }),
  },
}
