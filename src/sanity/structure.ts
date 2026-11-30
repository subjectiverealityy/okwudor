import type {StructureResolver} from 'sanity/structure'

import {SINGLETONS} from './schemaTypes'

/**
 * The Studio sidebar. Pages open straight into their one document; lists (events, posts,
 * gallery, FAQs) open as normal collections.
 */
export const structure: StructureResolver = (S) => {
  const page = (type: string, title: string) =>
    S.listItem()
      .title(title)
      .id(type)
      .schemaType(type)
      .child(S.document().schemaType(type).documentId(type).title(title))

  const pages = SINGLETONS.filter((s) => s.type !== 'siteSettings')

  return S.list()
    .title('Website')
    .items([
      S.listItem()
        .title('Pages')
        .id('pages')
        .child(S.list().title('Pages').items(pages.map((p) => page(p.type, p.title)))),
      S.divider(),
      S.documentTypeListItem('event').title('Events'),
      S.documentTypeListItem('post').title('Blog posts'),
      S.documentTypeListItem('galleryImage').title('Gallery photos'),
      S.documentTypeListItem('faq').title('FAQs'),
      S.divider(),
      page('siteSettings', 'Site settings'),
    ])
}
