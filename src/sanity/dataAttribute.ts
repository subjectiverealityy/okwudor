import {createDataAttribute} from 'next-sanity'

import {studioUrl} from './env'

/**
 * Click-to-edit marker for things that aren't text (images, cards). Text gets its overlay
 * automatically from stega; images need this attribute. Only rendered while editing.
 */
export function editAttr(doc: {_id: string; _type: string} | null | undefined, path: string, enabled: boolean) {
  if (!enabled || !doc) return undefined
  return createDataAttribute({id: doc._id, type: doc._type, path, baseUrl: studioUrl}).toString()
}
