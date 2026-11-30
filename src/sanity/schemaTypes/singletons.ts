import {BookIcon} from '@sanity/icons/Book'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {CogIcon} from '@sanity/icons/Cog'
import {DocumentsIcon} from '@sanity/icons/Documents'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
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
    group('contact', 'Contact details (footer)', [
      text('heading', 'Heading', {max: 30}),
      text('address', 'Address'),
      defineField({name: 'email', title: 'Email', type: 'string', validation: (rule) => rule.email()}),
      text('phone', 'Phone'),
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
      text('intro', 'Intro line', {required: true, max: 50}),
      text('title', 'Big title', {required: true, max: 24}),
      text('motto', 'Motto line', {max: 80}),
      image('image', 'Photo', {required: true}),
      text('faqButton', 'First button text (goes to FAQs)', {max: 32}),
      text('galleryButton', 'Second button text (goes to Gallery)', {max: 32}),
    ]),
    group('events', 'Upcoming events section', [
      ...sectionHeader(),
      text('viewAllButton', '"View all" button text', {max: 24}),
      paragraph('emptyText', 'Text when there are no upcoming events', {max: 140}),
    ], 'The events themselves come from the Events list.'),
    group('guide', 'Website guide section', [
      ...sectionHeader(),
      text('linkLabel', 'Card link text', {max: 20}),
      card('leadership', 'Card 1 (goes to Leadership)'),
      card('faqs', 'Card 2 (goes to FAQs)'),
      card('about', 'Card 3 (goes to About)'),
      card('resources', 'Card 4 (goes to Resources)'),
    ]),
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
    group('directions', 'Directions section', [
      ...sectionHeader(),
      richText('body', 'Text'),
      text('town', 'Town'),
      text('lga', 'LGA'),
      text('state', 'State'),
    ]),
  ],
  preview: {prepare: () => ({title: 'Events page'})},
})

export const faqPage = defineType({
  name: 'faqPage',
  title: 'FAQs page',
  type: 'document',
  icon: HelpCircleIcon,
  fields: [
    text('heading', 'Heading', {required: true, max: 60}),
    paragraph('intro', 'Intro text', {max: 200}),
    text('listHeading', 'Heading above the questions', {max: 40}),
  ],
  preview: {prepare: () => ({title: 'FAQs page'})},
})

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  icon: InfoOutlineIcon,
  fields: [
    group('hero', 'Top section', [
      ...sectionHeader({headingMax: 40}),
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

export const leadershipPage = defineType({
  name: 'leadershipPage',
  title: 'Leadership page',
  type: 'document',
  icon: UsersIcon,
  fields: [
    group('hero', 'Top section', [
      ...sectionHeader({headingMax: 50}),
      card('process', 'First card'),
      card('past', 'Second card'),
    ]),
    group('officers', 'Current officers section', [...sectionHeader(), peopleList('people', 'Officers')]),
    group('committees', 'Committees section', [
      ...sectionHeader(),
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
    group('ugoeze', 'Ugoeze section', [...sectionHeader(), card('card', 'Card')]),
    group('lolos', 'Lolos Association officers', [...sectionHeader(), peopleList('people', 'Officers')]),
    group('assembly', 'Peoples Assembly section', [
      ...sectionHeader(),
      peopleList('people', 'Officers'),
      richText('body', 'Text'),
    ]),
    group('visit', 'Visit section', [
      text('heading', 'Heading', {required: true, max: 40}),
      paragraph('text', 'Text', {max: 240}),
      text('eventsButton', 'First button text (goes to Events)', {max: 28}),
      text('faqButton', 'Second button text (goes to FAQs)', {max: 28}),
    ]),
  ],
  preview: {prepare: () => ({title: 'Leadership page'})},
})

const resourceCard = (name: string, title: string, buttonNote?: string) =>
  group(name, title, [
    ...sectionHeader(),
    richText('body', 'Text'),
    text('buttonLabel', 'Button text', {max: 28, description: buttonNote}),
  ])

export const resourcesPage = defineType({
  name: 'resourcesPage',
  title: 'Resources page',
  type: 'document',
  icon: BookIcon,
  fields: [
    group('hero', 'Top section', [
      ...sectionHeader(),
      paragraph('intro', 'Intro text', {max: 240}),
      text('contactHeading', 'Contact box heading', {max: 30}),
      text('phone', 'Phone'),
      defineField({name: 'email', title: 'Email', type: 'string', validation: (rule) => rule.email()}),
    ]),
    resourceCard('projects', 'Projects card', 'Goes to the donation link in Site settings. Leave empty to hide.'),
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
  fields: [...sectionHeader({headingMax: 40})],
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
    card('faqs', 'Card 2 (goes to FAQs)', [text('buttonLabel', 'Button text', {max: 24})]),
    card('resources', 'Card 3 (goes to Resources)', [text('buttonLabel', 'Button text', {max: 24})]),
    paragraph('note', 'Note at the bottom', {max: 160}),
  ],
  preview: {prepare: () => ({title: 'Page not found (404)'})},
})
