/** Site navigation. Fixed in code so the client can't break the menu. */
export const NAV = [
  {href: '/', label: 'Home'},
  {href: '/about', label: 'About'},
  // {href: '/events', label: 'Events'}, // Events page switched off for now
  {href: '/leadership', label: 'Leadership'},
  {href: '/resources', label: 'Resources'},
  {href: '/gallery', label: 'Gallery'},
  {href: '/blog', label: 'Blog'},
] as const

export const FOOTER_LINKS = [
  {href: '/about', label: 'About'},
  // {href: '/events', label: 'Events'}, // Events page switched off for now
  {href: '/leadership', label: 'Leadership'},
  {href: '/resources', label: 'Resources'},
  {href: '/gallery', label: 'Gallery'},
  {href: '/blog', label: 'Blog'},
] as const
