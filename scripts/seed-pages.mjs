/**
 * Copy for the inner pages, taken from the Framer site. Obvious typos are fixed; template
 * placeholder text (notable people, repeated card text) is left out or marked.
 */

let n = 0
const key = () => `k${(++n).toString(36).padStart(5, '0')}`

/** Portable Text from plain strings (paragraphs) and {ol: [...]} / {ul: [...]} lists. */
function pt(...items) {
  const blocks = []
  for (const item of items) {
    if (typeof item === 'string') {
      blocks.push({_type: 'block', _key: key(), style: 'normal', markDefs: [], children: [{_type: 'span', _key: key(), text: item, marks: []}]})
    } else {
      const [listItem, entries] = item.ol ? ['number', item.ol] : ['bullet', item.ul]
      for (const text of entries) {
        blocks.push({
          _type: 'block',
          _key: key(),
          style: 'normal',
          listItem,
          level: 1,
          markDefs: [],
          children: [{_type: 'span', _key: key(), text, marks: []}],
        })
      }
    }
  }
  return blocks
}

const people = (...rows) => rows.map(([name, role]) => ({_key: key(), _type: 'person', name, role}))

const AGENCIES = pt(
  'There are two major Federal Government Agencies in Okwudor Ancient Kingdom. They were both established during the tenure of our special in-law, Late Dr. Ogbonnaya Christopher Onu, when he was the Honourable Minister of Science & Technology. They are:',
  {ol: ['Nigerian Industrial Leather & Science Technology (NILEST)', 'Bio Resources Development Agency Centre (BIODEA)']},
  'Due to inadequate budgetary allocation, neither of them is completed, despite the efforts of Okwudor leadership at all levels. Okwudor will continue to press for the completion of the projects which are bound to bring immense educational, agricultural, economic and social benefits to Okwudor when they are completed and made functional.',
)

export const pageDocuments = () => [
  {
    _id: 'eventsPage',
    _type: 'eventsPage',
    hero: {heading: 'Upcoming Events', intro: 'Join any of our upcoming events. View', directionsLink: 'directions'},
    emptyText: 'There are no upcoming events right now. Please check back soon.',
    directions: {
      eyebrow: 'Directions',
      heading: 'Find Our Town',
      body: pt(
        'Okwudor in Njaba Local Government Area of Imo State lies within the triangle formed by the Orlu/Ihiala road, the Ihiala/Owerri road, and the Owerri/Orlu road.',
        'It is bounded on the North by Nkume, North East by Amucha, East by Ekwe, South by Umuaka, South West by Ihebionwere, and West by the Atta community.',
      ),
      town: 'Okwudor',
      lga: 'Njaba',
      state: 'Imo',
    },
  },
  {
    _id: 'aboutPage',
    _type: 'aboutPage',
    hero: {
      eyebrow: 'About Okwudor',
      heading: 'Learn About Our Town',
      motto: {title: 'Our Motto', text: 'Peace, Faith, Unity and Progress'},
      vision: {
        title: 'Our Vision',
        text: 'To be a model community in Imo State — united in purpose, rooted in faith, and prosperous in every generation — where every son and daughter of Okwudor lives with dignity, opportunity, and pride.',
      },
      mission: {
        title: 'Our Mission',
        text: 'To preserve the cultural identity, promote the welfare, and advance the sustainable development of Okwudor community through inclusive governance, education, and collective stewardship of our heritage.',
      },
    },
    story: {
      eyebrow: 'Our Story',
      heading: 'The Founding of Okwudor',
      body: pt(
        'A shepherd who essentially reared goats was said to have come from Ekwe in the now Isu L.G.A. to fetch fodder for his domestic animals. Upon crossing the Njaba river eastward he discovered the area overgrown with trumpetia (udo) which his animals largely fed on. The area was also large and arable that he often crossed over to both farm and tend his animals. Soon he decided to settle instead of having to cross over from time to time.',
        'Together with his wife, Obeohia, Okpunukwu settled in this place overgrown with Udo which he named Okwudor (literally meaning an area overgrown with trumpetia). They begot eight children: Umuduruoga, Abazu, Oseke, Okwara, Ofeke, Eleke, Elen and Ewi. Their descendants, but for Abazu, add “Umu” before their forebear’s name as in Umuduruoga, Abazu, Umuseke, Umuokwara, Umuofeke, Umuneke, Umuelem and Umuewi.',
        'These eight villages adopted a structural but convenient arrangement that placed each four villages in one unit. Thus there were Ihebinama Okwudor comprising Umuduruoga, Umuseke, Umuofeke and Umuelem; and Ihebionwere Okwudor comprising Abazu, Umuokwara, Umueke and Umuewi.',
        'However with the grant of autonomous status to Ihebionwere in 2002, what is left of Okwudor is what used to be Ihebinama. The people are essentially farmers in yam crops, hence the Okwudor man is said to have foregone asking for life in preference to foretelling on how his yams will yield more. The land is today inhabited by shepherds still, despite the predominance of farmers.',
        'The Obi of Okwudor rules Okwudor through the Obi of Okwudor-in-Council — the equivalent of a Cabinet or Executive Council. Every member of this Council was appointed by the Obi, who has the power to remove a member, dissolve, or reconstitute the Council at any time. The Obi traditionally appoints the Chairman, Deputy Chairman, and Secretary of the Council, as well as the Adviser on Cabinet Affairs. All other officials are elected. There have been five rulers of Okwudor:',
        {
          ol: [
            'Eze Nwannedo Durugbo',
            'Eze Onuoha Durueburuo',
            'Eze Alphonsus A. Duru',
            'Eze Barr. Anayochukwu E.A. Durueburuo',
            'HRH Eze Barr. Ben Chidi Onuora',
          ],
        },
      ),
    },
    structure: {
      eyebrow: 'Okwudor Administrative Structure',
      heading: 'Community Structure',
      intro: 'Okwudor has 4 Zones, 27 Villages and many Kindreds.',
      zonesHeading: 'The 4 zones are:',
      zones: [
        ['Umuduruogba', 'Umuduruoma-Amuma, Umudurunnuihe, Umuololo, Umuokorojunwa, Umuomenike, Umudiwehi, Umuduruagwu-Amuma, Umunze, Umuonujii, Umuemegharaibe, Umuezealaoha, Umuemezienna'],
        ['Umuseke', 'Umuakaje, Umuezeala, Umuokwaraoma, Umuofeke Ofeahia, Umudurunyeka-Enyimba, Umuduruakubuo-Enyimba'],
        ['Umuofeke', 'Umurashi-Ofeke, Umuduruehie-Ofeke, Umudururohama-Ofeke'],
        ['Umuelem', 'Umumnekita-Elem, Umualawa, Umuocha, Umuduru, Umuduruagbaje, Umuhu'],
      ].map(([name, villages]) => ({_key: key(), _type: 'zone', name, villagesTitle: `Villages in ${name}`, villages})),
    },
    notablePeople: {
      eyebrow: 'Personalities',
      heading: 'Notable People',
      intro: 'Here are some notable personalities that are from Okwudor.',
      // The Framer page only had "Name - achievements" placeholders. The section stays hidden until people are added.
      people: [],
    },
  },
  {
    _id: 'leadershipPage',
    _type: 'leadershipPage',
    hero: {
      eyebrow: 'The Obi of Okwudor',
      heading: 'HRH Eze Barr. Ben Chidi Onuora',
      process: {
        title: 'Our Process',
        text: 'The Obi of Okwudor rules Okwudor through the Obi of Okwudor-in-Council — the equivalent of a Cabinet or Executive Council. Every member of this Council was appointed by the Obi, who has the power to remove a member, dissolve, or reconstitute the Council at any time. The Obi traditionally appoints the Chairman, Deputy Chairman, and Secretary of the Council, as well as the Adviser on Cabinet Affairs. All other officials are elected.',
      },
      past: {
        title: 'Our Past',
        text: 'Before the coronation of HRH Eze Barr. Ben Chidi Onuora on March 25, 2025, there had been four rulers of Okwudor in recent history:',
        list: [
          'Eze Nwannedo Durugbo',
          'Eze Onuoha Durueburuo',
          'Eze Alphonsus A. Duru',
          'HRH Eze Barr. Anayochukwu E.A. Durueburuo',
        ],
      },
    },
    officers: {
      eyebrow: 'Current Officers',
      heading: 'The Obi of Okwudor-in-Council',
      people: people(
        ['Chief Barr. Anthony Ohayagha Uzonwune', 'Chairman'],
        ['Chief Barnabas I. Umelo', 'Deputy Chairman'],
        ['Ichie Prince Eripkosi', 'Secretary'],
        ['Chief Sam Onyenaobiya', 'Adviser to the Obi on Cabinet Affairs'],
        ['Ichie Chioma Mbidoaka', 'Financial Secretary'],
        ['Ichie Peter Okorocha', 'Treasurer'],
        ['Chief Innocent Onyebueke', 'Welfare Officer 1'],
        ['Ichie Hiliary Ihesie', 'Welfare Officer 2'],
        ['Ichie Isaac Duruanyawu', 'PRO'],
        ['Ichie Bonny Durunnawuba', 'Provost 1'],
        ['Ichie Cyprian Oguike', 'Provost 2'],
        ['Ichie Vitalis Nwoke', 'Assistant Secretary'],
      ),
    },
    committees: {
      eyebrow: 'Committee Leaders',
      intro:
        'The Obi of Okwudor-in-Council has nine committees with Chairmen, Alternate Chairmen and Vice Chairmen appointed by the Obi. The current leaders of the Committees are:',
      list: [
        ['Agriculture & Industry', [['Ichie Samuel Ezeonye', 'Chairman'], ['Ichie Vitalis Asife', 'Vice Chairman']]],
        ['Works & Infrastructure', [['Ichie Oliver Ejikeme', 'Chairman'], ['Ichie Engr. Anthony Okorondu', 'Vice Chairman']]],
        [
          'Education & Skills Acquisition',
          [['Ichie Dr. ABC Odika', 'Chairman'], ['Ichie Professor Bernard Jiburum', 'Alternate Chairman'], ['Ichie Vitalis Nwoke', 'Vice Chairman']],
        ],
        ['Health & Sports', [['Ichie Dr. Protase Iwuaba', 'Chairman'], ['Ichie Emma Mbidoaka', 'Vice Chairman']]],
        ['Culture & Museum Development', [['Ichie Bonny Durunnawuba', 'Chairman'], ['Chief Godwin Anyamele', 'Vice Chairman']]],
        [
          'Diaspora Affairs',
          [['Chief Basil Okpara', 'Chairman'], ['Chief Raphael V.C. Oguike', 'Vice Chairman 1'], ['Ichie Anthony Enwere', 'Vice Chairman 2']],
        ],
        [
          'Legal',
          [['Barr. Alex Ndukuba', 'Chairman'], ['Ichie Barr. Patrick Amaechi', 'Alternate Chairman'], ['Barr. Charles Duruwunne', 'Vice Chairman']],
        ],
        ['Welfare', [['Chief Innocent Onyebueke', 'Chairman'], ['Ichie Rev. Father Ekene Ihenetu', 'Vice Chairman']]],
        ['Ethics & Discipline', [['Chief Barnabas Umelo', 'Chairman']]],
      ].map(([name, members]) => ({_key: key(), _type: 'committee', name, members: people(...members)})),
    },
    ugoeze: {
      eyebrow: 'The Ugoeze of Okwudor',
      heading: 'Ugoeze Barr. Ngozi Iheoma Onuora',
    },
    lolos: {
      eyebrow: 'Current Officers',
      heading: 'Obi of Okwudor-in-Council Lolos Association',
      text: 'This body is for the wives of the members of the Obi of Okwudor-in-Council. The Ugoeze of Okwudor, Ugoeze Barr. Ngozi Iheoma Onuora, is the leader of the Lolos. The Association has its own executives and committees similar to the ones for the men. The Association, apart from supporting the men, plays very important roles in the development of Okwudor and imparting moral values, especially on women, youths and children.',
      people: people(['Lolo Dr. Oyinye Uzonwune', 'Chairperson']),
    },
    assembly: {
      eyebrow: 'Current Officers',
      heading: 'Okwudor Peoples Assembly',
      people: people(['Ichie Joachim Mbama', 'President General'], ['Lolo Grace Jinehu', 'Chairperson, Okwudor Peoples Assembly — Women Wing']),
      zonalHeading: 'Zonal Chairmen',
      zonalChairmen: people(
        ['Mr Chima Madu', 'Umuduruogba Zone'],
        ['Engr. Andy Moore Ojinnaka', 'Umuseke Zone'],
        ['Mr Okwudiri Izuaghadike', 'Umuofeke Zone'],
        ['Ichie Obi Obioma', 'Umuelem Zone'],
      ),
      body: pt(
        'Okwudor Peoples Assembly (OPA) is the central administrative body for Okwudor. It is headed by a President General, Ichie Joachim Mbama. There is also the Okwudor Peoples Assembly, Women Wing, headed by Lolo Grace Jinehu which, as the name implies, handles the affairs of all women in Okwudor. There is a Chairman for each of the four zones of Okwudor. Subject to the supreme authority and direction of the Obi of Okwudor, the OPA is in charge of all matters of development in Okwudor.',
      ),
    },
    visit: {
      heading: 'Visit Okwudor',
      text: 'The best way to get to know our community is to visit our town. Arrive with an open mind, grab some palm wine and our famous cashews, and get to know our people.',
      eventsButton: 'See Upcoming Events',
    },
  },
  {
    _id: 'resourcesPage',
    _type: 'resourcesPage',
    hero: {
      eyebrow: 'Helpful Resources',
      heading: 'Community Resources',
      intro:
        'Here, you can donate and contribute to our Community Projects, learn about our current Infrastructure and Institutions and read our Constitution.',
      contactHeading: 'Contact Us',
    },
    projects: {eyebrow: 'Projects', heading: 'Donate to Community Projects', body: pt('Donate to Okwudor.'), buttonLabel: 'Donate'},
    artisans: {
      eyebrow: 'Coming Soon',
      heading: 'Artisans Directory',
      body: pt(
        'A list of skilled artisans in Okwudor, with their contact details, is coming soon. Are you an artisan in Okwudor? Contact us to be included.',
      ),
      buttonLabel: 'Contact Us',
    },
    institutions: {
      eyebrow: 'Institutions',
      heading: 'Health and Education',
      body: pt('There are several public and private schools in Okwudor. Among them are:', {
        ol: [
          'Ezeala College of Nursing',
          'Okwudor Secondary Technical School',
          'Central School, Umuduruogba',
          'Community School, Umuseke',
          'Premier Town School, Umuofeke',
          'Town School, Umuelem',
        ],
      }),
      buttonLabel: 'View Our Gallery',
    },
    // On Framer these two cards repeated the Projects text as a placeholder.
    infrastructure: {eyebrow: 'Infrastructure', heading: 'Economy and Agencies', body: AGENCIES, buttonLabel: 'View Our Gallery'},
    constitution: {
      eyebrow: 'Constitution',
      heading: 'Okwudor’s Constitution',
      body: pt('Text about the Okwudor constitution will be added here soon.'),
    },
  },
  {_id: 'galleryPage', _type: 'galleryPage', eyebrow: 'Gallery', heading: 'Images From Our Community'},
  {_id: 'blogPage', _type: 'blogPage', heading: 'Blog', emptyText: 'Posts will appear here soon.'},
  {
    _id: 'notFoundPage',
    _type: 'notFoundPage',
    eyebrow: 'Page not found',
    heading: 'We couldn’t find that page.',
    text: 'The link may be old, or the page may have moved. You can go back home, see our upcoming events, or find useful resources.',
    homeButton: 'Go home',
    eventsButton: 'See upcoming events',
    helpfulHeading: 'Helpful places to start',
    events: {title: 'Events', text: 'See upcoming meetings and events in Okwudor.', buttonLabel: 'View events'},
    resources: {title: 'Resources', text: 'Community projects, institutions, donations and our constitution.', buttonLabel: 'View resources'},
  },
]
