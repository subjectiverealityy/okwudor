/**
 * One-time import of the Framer content and images into Sanity.
 *
 *   npm run seed            # adds anything missing, never overwrites the client's edits
 *   npm run seed -- --force # replaces the seeded documents with the original Framer content
 *
 * Needs SANITY_API_WRITE_TOKEN (an Editor token) in .env.local.
 */
import {createClient} from '@sanity/client'

import {buildDocuments, framerUrl, gallery, images} from './seed-data.mjs'

const {NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset, SANITY_API_WRITE_TOKEN: token} =
  process.env

if (!projectId || !dataset || !token) {
  console.error('Set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and SANITY_API_WRITE_TOKEN in .env.local')
  process.exit(1)
}

const force = process.argv.includes('--force')
const client = createClient({projectId, dataset, token, apiVersion: '2026-11-01', useCdn: false})

const files = [...Object.values(images).map((i) => i.file), ...gallery.map((g) => g.file)]

/** Uploads each Framer image once. Sanity de-duplicates identical files, so re-running is safe. */
async function uploadImages() {
  const assets = {}
  let done = 0
  for (const file of files) {
    try {
      const res = await fetch(framerUrl(file))
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buffer = Buffer.from(await res.arrayBuffer())
      const asset = await client.assets.upload('image', buffer, {filename: file})
      assets[file] = asset._id
      done++
      process.stdout.write(`\rUploaded ${done}/${files.length} images`)
    } catch (err) {
      console.warn(`\nSkipped ${file}: ${err.message}`)
    }
  }
  process.stdout.write('\n')
  return assets
}

const assets = await uploadImages()
const docs = buildDocuments(assets)

const tx = client.transaction()
for (const doc of docs) {
  if (force) tx.createOrReplace(doc)
  else tx.createIfNotExists(doc)
}
await tx.commit()

console.log(`${force ? 'Replaced' : 'Created (if missing)'} ${docs.length} documents.`)
console.log('Open /studio to check them. You can delete SANITY_API_WRITE_TOKEN now.')
