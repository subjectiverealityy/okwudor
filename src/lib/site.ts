/** The site's public address: NEXT_PUBLIC_SITE_URL if set, else the URL Netlify provides, else local dev. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || 'http://localhost:3000').replace(/\/+$/, '')
