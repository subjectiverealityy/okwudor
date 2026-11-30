import {createClient} from 'next-sanity'

import {apiVersion, dataset, projectId, studioUrl} from './env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published',
  // Invisible markers in strings that power click-to-edit overlays in the Presentation tool.
  // They are only added while draft mode is on (see `getFetchOptions`).
  stega: {studioUrl},
})
