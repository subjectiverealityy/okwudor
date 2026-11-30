import {defineArrayMember, defineField} from 'sanity'

/**
 * Small builders so every schema only exposes content fields (text, images, links, files).
 * Nothing here controls layout, colour, spacing or section order: those live in code.
 */

type FieldOpts = {
  description?: string
  required?: boolean
  /** Soft limit that keeps text from breaking the design. Shows a warning, not an error. */
  max?: number
  initialValue?: string
  rows?: number
}

export function text(name: string, title: string, opts: FieldOpts = {}) {
  return defineField({
    name,
    title,
    type: 'string',
    description: opts.description,
    initialValue: opts.initialValue,
    validation: (rule) => {
      let r = rule
      if (opts.required) r = r.required()
      if (opts.max) r = r.max(opts.max).warning(`Keep this under ${opts.max} characters so it fits the design.`)
      return r
    },
  })
}

export function paragraph(name: string, title: string, opts: FieldOpts = {}) {
  return defineField({
    name,
    title,
    type: 'text',
    rows: opts.rows ?? 3,
    description: opts.description,
    initialValue: opts.initialValue,
    validation: (rule) => {
      let r = rule
      if (opts.required) r = r.required()
      if (opts.max) r = r.max(opts.max).warning(`Keep this under ${opts.max} characters so it fits the design.`)
      return r
    },
  })
}

/** Rich text with paragraphs, lists, bold, italic and links only. No headings, no colours. */
export function richText(name: string, title: string, opts: {description?: string; required?: boolean} = {}) {
  return defineField({
    name,
    title,
    type: 'simpleRichText',
    description: opts.description,
    validation: opts.required ? (rule) => rule.required() : undefined,
  })
}

export function image(name: string, title: string, opts: {description?: string; required?: boolean} = {}) {
  return defineField({
    name,
    title,
    type: 'image',
    description: opts.description,
    options: {hotspot: true},
    fields: [
      defineField({
        name: 'alt',
        title: 'Image description',
        type: 'string',
        description: 'Describe the photo for people using screen readers.',
      }),
    ],
    validation: opts.required ? (rule) => rule.required() : undefined,
  })
}

/** Eyebrow label + heading, used at the top of most sections. */
export function sectionHeader(opts: {eyebrow?: string; heading?: string; headingMax?: number} = {}) {
  return [
    text('eyebrow', 'Small label above the heading', {initialValue: opts.eyebrow, max: 40}),
    text('heading', 'Heading', {initialValue: opts.heading, required: true, max: opts.headingMax ?? 60}),
  ]
}

/** A fixed group of fields, shown as a collapsible box in the Studio. */
export function group(name: string, title: string, fields: ReturnType<typeof defineField>[], description?: string) {
  return defineField({
    name,
    title,
    type: 'object',
    description,
    options: {collapsible: true, collapsed: false},
    fields,
  })
}

/** Title + short text card. */
export function card(name: string, title: string, extra: ReturnType<typeof defineField>[] = [], description?: string) {
  return group(
    name,
    title,
    [text('title', 'Title', {required: true, max: 60}), paragraph('text', 'Text', {max: 400}), ...extra],
    description,
  )
}

/** A list of people with a role, e.g. officers. Entries can be added, removed and reordered. */
export function peopleList(name: string, title: string) {
  return defineField({
    name,
    title,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'object',
        name: 'person',
        fields: [text('name', 'Name', {required: true}), text('role', 'Role')],
        preview: {select: {title: 'name', subtitle: 'role'}},
      }),
    ],
  })
}
