import {notFound} from 'next/navigation'

// Any unknown URL renders (site)/not-found.tsx, so 404s keep the header and footer.
export function generateStaticParams() {
  return [{missing: ['__404__']}]
}

export default function CatchAll() {
  notFound()
}
