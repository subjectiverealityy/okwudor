import {BookIcon} from '@sanity/icons/Book'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {CogIcon} from '@sanity/icons/Cog'
import {DocumentsIcon} from '@sanity/icons/Documents'
import {HomeIcon} from '@sanity/icons/Home'
import {ImagesIcon} from '@sanity/icons/Images'
import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {UsersIcon} from '@sanity/icons/Users'
import {WarningOutlineIcon} from '@sanity/icons/WarningOutline'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {card, group, image, paragraph, peopleList, richText, sectionHeader, text} from './helpers'

/**
 * One document per page. Each page's sections are fixed in code, so these schemas only hold
 * the words and pictures that go into them. Singletons cannot be created, duplicated or
 * deleted in the Studio (see sanity.config.ts).
 */

/** Replaced by Site settings > Who to contact. Hidden, so old saved values don't show as unknown fields. */
const retiredContactFields = [
  defineField({name: 'phone', title: 'Phone', type: 'string', hidden: true}),
  defineField({name: 'email', title: 'Email', type: 'string', hidden: true}),
]

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    text('siteName', 'Site name', {required: true, max: 30}),
    image('logo', 'Logo', {required: true}),
    paragraph('description', 'Site description', {
      description: 'Shown in search results and in the footer.',
      max: 160,
    }),
    group('donate', 'Donation button', [
      text('label', 'Button text', {required: true, max: 24}),
      defineField({
        name: 'href',
        title: 'Button link',
        type: 'url',
        validation: (rule) => rule.uri({allowRelative: true, scheme: ['http', 'https']}),
      }),
    ]),
    group('contact', 'Contact details (footer and Resources page)', [
      text('heading', 'Heading (footer)', {max: 30}),
      text('address', 'Address (footer)'),
      defineField({
        name: 'contacts',
        title: 'Who to contact',
        description: 'Add one entry for each office, for example Palace and OPA. Shown in the footer and in the contact box on the Resources page.',
        type: 'array',
        of: [
          defineArrayMember({
            type: 'object',
            name: 'contactPerson',
            title: 'Contact',
            fields: [
              text('name', 'Name', {required: true, max: 40}),
              text('phone', 'Phone'),
              defineField({name: 'email', title: 'Email', type: 'string', validation: (rule) => rule.email()}),
            ],
            preview: {select: {title: 'name', subtitle: 'phone'}},
          }),
        ],
      }),
      ...retiredContactFields,
    ]),
    text('footerLinksHeading', 'Footer links heading', {max: 30}),
    text('copyright', 'Copyright text', {max: 40}),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  icon: HomeIcon,
  fields: [
    group('hero', 'Top section', [
      text('intro', 'Line above the big title', {required: true, max: 50}),
      text('title', 'Big title', {required: true, max: 24}),
      text('outro', 'Line under the big title', {max: 50}),
      image('image', 'Photo', {required: true}),
      // Stored as `galleryButton` (its original target) so the text already entered is kept.
      text('galleryButton', 'First button text (goes to Events)', {max: 32}),
      text('aboutButton', 'Second button text (goes to About)', {max: 32}),
    ]),
    group(
      'about',
      'About teaser section',
      [
        text('eyebrow', 'Small label above the heading', {max: 40}),
        text('heading', 'Heading', {max: 60}),
        paragraph('text', 'Text', {max: 240}),
        text('buttonLabel', 'Button text (goes to About)', {max: 24}),
      ],
      'The zone and village numbers come from the About page. Leave the heading empty to hide this section.',
    ),
    group('events', 'Upcoming events section', [
      ...sectionHeader(),
      text('viewAllButton', '"View all" button text', {max: 24}),
      paragraph('emptyText', 'Text when there are no upcoming events', {max: 140}),
    ], 'The events themselves come from the Events list.'),
    group('gallery', 'Gallery preview section', [
      text('eyebrow', 'Small label above the heading', {max: 40}),
      text('heading', 'Heading', {max: 60}),
      text('buttonLabel', 'Button text (goes to Gallery)', {max: 24}),
      defineField({
        name: 'photos',
        title: 'Photos',
        description:
          'Pick up to 6 photos from Gallery photos. To reorder, hover over a photo and drag it by the handle in its corner. They show on the home page in this order, left to right. Leave empty to hide this section.',
        type: 'array',
        of: [defineArrayMember({type: 'reference', to: [{type: 'galleryImage'}]})],
        options: {layout: 'grid', sortable: true},
        validation: (rule) => rule.max(6).unique(),
      }),
    ]),
    group(
      'blog',
      'Latest blog posts section',
      [
        text('eyebrow', 'Small label above the heading', {max: 40}),
        text('heading', 'Heading', {max: 60}),
        text('buttonLabel', 'Button text (goes to Blog)', {max: 24}),
      ],
      'The 3 newest posts are shown automatically. Leave the heading empty to hide this section.',
    ),
    group('guide', 'Website guide section', [
      ...sectionHeader(),
      text('linkLabel', 'Card link text', {max: 20}),
      card('leadership', 'Card 1 (goes to Leadership)'),
      card('about', 'Card 2 (goes to About)'),
      card('resources', 'Card 3 (goes to Resources)'),
      card('gallery', 'Card 4 (goes to Gallery)'),
      // Replaced by the Artisans card from the Resources page. Hidden, so old saved text doesn't show as an unknown field.
      defineField({
        name: 'artisans',
        title: 'Artisans',
        type: 'object',
        hidden: true,
        fields: ['title', 'text', 'badge'].map((name) => defineField({name, type: 'string'})),
      }),
    ], 'The Artisans card under these comes from the Resources page.'),
  ],
  preview: {prepare: () => ({title: 'Home page'})},
})

export const eventsPage = defineType({
  name: 'eventsPage',
  title: 'Events page',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    group('hero', 'Top section', [
      text('heading', 'Heading', {required: true, max: 40}),
      text('intro', 'Intro text', {max: 120}),
      text('directionsLink', 'Directions link text', {max: 24}),
    ]),
    paragraph('emptyText', 'Text when there are no upcoming events', {max: 140}),
    group('directions', 'Directions section (shown on the home page)', [
      ...sectionHeader(),
      richText('body', 'Text'),
      text('town', 'Town'),
      text('lga', 'LGA'),
      text('state', 'State'),
    ]),
  ],
  preview: {prepare: () => ({title: 'Events page'})},
})

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  icon: InfoOutlineIcon,
  fields: [
    group('hero', 'Top section', [
      ...sectionHeader({headingMax: 40}),
      image('image', 'Photo', {description: 'Shown under the heading, uncropped.'}),
      card('motto', 'Motto card'),
      card('vision', 'Vision card'),
      card('mission', 'Mission card'),
    ]),
    group('story', 'Story section', [...sectionHeader(), richText('body', 'Story')]),
    group('structure', 'Community structure section', [
      ...sectionHeader(),
      paragraph('intro', 'Intro text', {max: 200}),
      text('zonesHeading', 'Heading above the zones list', {max: 40}),
      defineField({
        name: 'zones',
        title: 'Zones',
        description: 'The zone and village numbers shown on the page are counted from this list.',
        type: 'array',
        of: [
          defineArrayMember({
            type: 'object',
            name: 'zone',
            fields: [
              text('name', 'Zone name', {required: true}),
              text('villagesTitle', 'Card title', {description: 'For example "Villages in Umuduruogba".'}),
              paragraph('villages', 'Villages', {description: 'Separate villages with commas.'}),
            ],
            preview: {select: {title: 'name', subtitle: 'villages'}},
          }),
        ],
      }),
    ]),
    group('notablePeople', 'Notable people section', [
      ...sectionHeader(),
      paragraph('intro', 'Intro text', {max: 200}),
      defineField({
        name: 'people',
        title: 'People',
        type: 'array',
        of: [
          defineArrayMember({
            type: 'object',
            name: 'notablePerson',
            fields: [text('name', 'Name', {required: true}), text('achievement', 'Achievement')],
            preview: {select: {title: 'name', subtitle: 'achievement'}},
          }),
        ],
      }),
    ]),
  ],
  preview: {prepare: () => ({title: 'About page'})},
})

const PORTRAIT_NOTE = 'Shown on the right of the section. Click "Edit hotspot" and drag it onto the face so it stays in view.'

export const leadershipPage = defineType({
  name: 'leadershipPage',
  title: 'Leadership page',
  type: 'document',
  icon: UsersIcon,
  fields: [
    group('hero', 'Top section', [
      ...sectionHeader({headingMax: 50}),
      image('portrait', 'Portrait photo', {description: PORTRAIT_NOTE}),
      card('process', 'First card'),
      card('past', 'Second card', [
        defineField({
          name: 'list',
          title: 'List under the text',
          description: 'Optional. One name per item, for example past rulers. Drag to reorder.',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
        }),
      ]),
    ]),
    group('officers', 'Current officers section', [...sectionHeader(), peopleList('people', 'Officers')]),
    group('committees', 'Committees section', [
      text('eyebrow', 'Subheading', {max: 40}),
      paragraph('intro', 'Intro text', {max: 300}),
      defineField({
        name: 'list',
        title: 'Committees',
        type: 'array',
        of: [
          defineArrayMember({
            type: 'object',
            name: 'committee',
            fields: [text('name', 'Committee name', {required: true}), peopleList('members', 'Members')],
            preview: {select: {title: 'name'}},
          }),
        ],
      }),
    ]),
    group('ugoeze', 'Ugoeze section', [
      ...sectionHeader(),
      image('portrait', 'Portrait photo', {description: PORTRAIT_NOTE}),
    ]),
    group('lolos', 'Lolos Association section', [
      ...sectionHeader(),
      paragraph('text', 'Text', {rows: 5, max: 600}),
      peopleList('people', 'Officers'),
    ]),
    group('assembly', 'Peoples Assembly section', [
      ...sectionHeader(),
      peopleList('people', 'Officers'),
      richText('body', 'Text'),
      image('photo', 'First photo', {description: 'Shown under the officers, uncropped. For example the President General.'}),
      text('photoCaption', 'First photo caption', {max: 80}),
      image('photo2', 'Second photo', {description: 'Shown beside the first photo. For example the Women Wing Chairperson.'}),
      text('photo2Caption', 'Second photo caption', {max: 80}),
      // The third photo slot was removed. Hidden, so a photo saved there doesn't show as an unknown field.
      defineField({name: 'photo3', type: 'image', hidden: true}),
      defineField({name: 'photo3Caption', type: 'string', hidden: true}),
      text('zonalHeading', 'Zonal chairmen heading', {max: 40}),
      peopleList('zonalChairmen', 'Zonal chairmen (shown under the photos)'),
    ]),
    group('visit', 'Visit section', [
      text('heading', 'Heading', {required: true, max: 40}),
      paragraph('text', 'Text', {max: 240}),
      text('eventsButton', 'Button text (goes to Events)', {max: 28}),
    ]),
  ],
  preview: {prepare: () => ({title: 'Leadership page'})},
})

const resourceCard = (name: string, title: string, buttonNote?: string, extra: ReturnType<typeof defineField>[] = []) =>
  group(name, title, [
    ...sectionHeader(),
    richText('body', 'Text'),
    ...extra,
    text('buttonLabel', 'Button text', {max: 28, description: buttonNote}),
  ])

const bankAccounts = defineField({
  name: 'bankAccounts',
  title: 'Bank accounts',
  description: 'Shown under the text, one box per account. Drag to reorder.',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'object',
      name: 'bankAccount',
      title: 'Bank account',
      fields: [
        text('accountName', 'Account name', {required: true, max: 60}),
        text('bank', 'Bank', {required: true, max: 40}),
        defineField({
          name: 'accountNumber',
          title: 'Account number',
          type: 'string',
          description: 'Digits only, for example 3002132592.',
          validation: (rule) => rule.required().regex(/^\d{10}$/, {name: '10-digit account number'}),
        }),
      ],
      preview: {
        select: {title: 'accountName', bank: 'bank', number: 'accountNumber'},
        prepare: ({title, bank, number}) => ({title, subtitle: [bank, number].filter(Boolean).join(' · ')}),
      },
    }),
  ],
})

export const resourcesPage = defineType({
  name: 'resourcesPage',
  title: 'Resources page',
  type: 'document',
  icon: BookIcon,
  fields: [
    group('hero', 'Top section', [
      ...sectionHeader(),
      paragraph('intro', 'Intro text', {max: 240}),
      text('contactHeading', 'Contact box heading', {
        max: 30,
        description: 'The phone numbers and emails come from Site settings.',
      }),
      ...retiredContactFields,
    ]),
    resourceCard(
      'projects',
      'Projects card',
      'Goes to the donation link in Site settings, or to the contact box until a real donation link is set. Leave empty to hide.',
      [bankAccounts],
    ),
    resourceCard('artisans', 'Artisans card (also on the home page)', 'Goes to the contact box. Leave empty to hide.'),
    resourceCard('institutions', 'Institutions card', 'Goes to the Gallery. Leave empty to hide.'),
    resourceCard('infrastructure', 'Infrastructure card', 'Goes to the Gallery. Leave empty to hide.'),
    resourceCard('constitution', 'Constitution card', 'Leave empty to hide.'),
  ],
  preview: {prepare: () => ({title: 'Resources page'})},
})

export const galleryPage = defineType({
  name: 'galleryPage',
  title: 'Gallery page',
  type: 'document',
  icon: ImagesIcon,
  fields: [
    ...sectionHeader({headingMax: 40}),
    defineField({
      name: 'photoOrder',
      title: 'Photo order',
      description:
        'Optional. Add photos here and drag them (hover over a photo, then use the handle in its corner) to set the order they appear in on the gallery page. Photos not in this list come after, newest first.',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'galleryImage'}]})],
      options: {layout: 'grid', sortable: true},
      validation: (rule) => rule.unique(),
    }),
  ],
  preview: {prepare: () => ({title: 'Gallery page'})},
})

export const blogPage = defineType({
  name: 'blogPage',
  title: 'Blog page',
  type: 'document',
  icon: DocumentsIcon,
  fields: [text('heading', 'Heading', {required: true, max: 30}), paragraph('emptyText', 'Text when there are no posts')],
  preview: {prepare: () => ({title: 'Blog page'})},
})

export const notFoundPage = defineType({
  name: 'notFoundPage',
  title: 'Page not found (404)',
  type: 'document',
  icon: WarningOutlineIcon,
  fields: [
    ...sectionHeader({headingMax: 50}),
    paragraph('text', 'Text', {max: 240}),
    text('homeButton', 'First button text (goes Home)', {max: 24}),
    text('eventsButton', 'Second button text (goes to Events)', {max: 24}),
    text('helpfulHeading', 'Heading above the cards', {max: 40}),
    card('events', 'Card 1 (goes to Events)', [text('buttonLabel', 'Button text', {max: 24})]),
    card('resources', 'Card 2 (goes to Resources)', [text('buttonLabel', 'Button text', {max: 24})]),
    paragraph('note', 'Note at the bottom', {max: 160}),
  ],
  preview: {prepare: () => ({title: 'Page not found (404)'})},
})
