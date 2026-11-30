/** Site navigation. Fixed in code so the client can't break the menu. */
export const NAV = [
  {href: '/', label: 'Home'},
  {href: '/leadership', label: 'Leadership'},
  {href: '/about', label: 'About'},
  {href: '/gallery', label: 'Gallery'},
  {href: '/events', label: 'Events'},
  {href: '/faqs', label: 'FAQs'},
  {href: '/resources', label: 'Resources'},
  {href: '/blog', label: 'Blog'},
] as const

export const FOOTER_LINKS = [
  {href: '/events', label: 'Events'},
  {href: '/faqs', label: 'FAQs'},
  {href: '/about', label: 'About'},
  {href: '/leadership', label: 'Leadership'},
  {href: '/resources', label: 'Resources'},
  {href: '/blog', label: 'Blog'},
] as const
