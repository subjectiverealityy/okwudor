import {CalendarIcon} from '@sanity/icons/Calendar'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

import {image, paragraph, text} from './helpers'

/** Repeatable content. The client can add and remove these freely. */

export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    text('title', 'Event name', {required: true, max: 60}),
    defineField({
      name: 'startsAt',
      title: 'Date and time',
      type: 'datetime',
      description: 'Events disappear from the website automatically once this time has passed.',
      options: {timeStep: 15},
      validation: (rule) => rule.required(),
    }),
    text('location', 'Location'),
    paragraph('details', 'Details', {rows: 4}),
  ],
  orderings: [{title: 'Date', name: 'startsAtAsc', by: [{field: 'startsAt', direction: 'asc'}]}],
  preview: {
    select: {title: 'title', date: 'startsAt'},
    prepare: ({title, date}) => ({
      title,
      subtitle: date ? new Date(date).toLocaleString('en-GB', {dateStyle: 'medium', timeStyle: 'short'}) : 'No date',
    }),
  },
})

export const post = defineType({
  name: 'post',
  title: 'Blog post',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    text('title', 'Title', {required: true, max: 90}),
    defineField({
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      description: 'Click "Generate" to create this from the title.',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Date',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    paragraph('excerpt', 'Short summary', {description: 'Used when the post is shared on social media.', max: 200}),
    defineField({name: 'body', title: 'Post', type: 'postBody'}),
  ],
  orderings: [{title: 'Newest first', name: 'publishedAtDesc', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'publishedAt'}},
})

export const GALLERY_CATEGORIES = [
  {title: 'Education', value: 'education'},
  {title: 'Religion', value: 'religion'},
  {title: 'Leadership', value: 'leadership'},
  {title: 'Events', value: 'events'},
  {title: 'Others', value: 'others'},
] as const

export const galleryImage = defineType({
  name: 'galleryImage',
  title: 'Gallery photo',
  type: 'document',
  icon: ImageIcon,
  fields: [
    image('image', 'Photo', {required: true}),
    text('caption', 'Caption', {max: 80}),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {list: [...GALLERY_CATEGORIES], layout: 'radio'},
      initialValue: 'others',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'caption', subtitle: 'category', media: 'image'},
    prepare: ({title, subtitle, media}) => ({
      title: title || 'No caption',
      subtitle: GALLERY_CATEGORIES.find((c) => c.value === subtitle)?.title,
      media,
    }),
  },
})

export const faq = defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  icon: HelpCircleIcon,
  fields: [
    text('question', 'Question', {required: true, max: 120}),
    defineField({name: 'answer', title: 'Answer', type: 'simpleRichText'}),
    defineField({
      name: 'order',
      title: 'Position',
      type: 'number',
      description: 'Lower numbers show first.',
      initialValue: 10,
    }),
  ],
  orderings: [{title: 'Position', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'question'}},
})
