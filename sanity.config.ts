'use client'

/**
 * Sanity Studio, embedded in the website at /studio.
 *
 * How the design is locked:
 * - Schemas only contain text, images, links and dates. Layout, colours, fonts, spacing and
 *   the order of sections are in the Next.js code, so they cannot be changed from here.
 * - Each page is a single fixed document: it can't be created, duplicated, deleted or unpublished.
 * - Rich text only allows paragraphs, lists, bold, italic and links (blog posts also get
 *   subheadings, quotes and images).
 * - The GROQ query tool (Vision) only loads in development.
 */
import {visionTool} from '@sanity/vision'
import {defineConfig, type DocumentActionComponent} from 'sanity'
import {presentationTool} from 'sanity/presentation'
import {structureTool} from 'sanity/structure'

import {apiVersion, dataset, projectId, studioUrl} from './src/sanity/env'
import {resolve} from './src/sanity/presentation/resolve'
import {schemaTypes, SINGLETON_TYPES} from './src/sanity/schemaTypes'
import {structure} from './src/sanity/structure'

const SINGLETON_ACTIONS = new Set(['publish', 'discardChanges', 'restore'])

export default defineConfig({
  name: 'okwudor',
  title: 'Okwudor Website',
  basePath: studioUrl,
  projectId,
  dataset,

  plugins: [
    presentationTool({
      title: 'Edit the website',
      resolve,
      previewUrl: {previewMode: {enable: '/api/draft-mode/enable'}},
    }),
    structureTool({title: 'Content', structure}),
    ...(process.env.NODE_ENV === 'development' ? [visionTool({defaultApiVersion: apiVersion})] : []),
  ],

  schema: {
    types: schemaTypes,
    // Pages can't be created from the "+ Create" menu.
    templates: (templates) => templates.filter(({schemaType}) => !SINGLETON_TYPES.has(schemaType)),
  },

  document: {
    // Pages only get Publish / Discard changes / Restore: no Delete, Duplicate or Unpublish.
    actions: (actions, {schemaType}) =>
      SINGLETON_TYPES.has(schemaType)
        ? actions.filter((a: DocumentActionComponent) => a.action && SINGLETON_ACTIONS.has(a.action))
        : actions,
    newDocumentOptions: (items, {creationContext}) =>
      creationContext.type === 'global'
        ? items.filter((item) => !SINGLETON_TYPES.has(item.templateId))
        : items,
  },
})
