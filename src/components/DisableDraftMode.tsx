'use client'

import {useIsPresentationTool} from 'next-sanity/hooks'

/** Shown only when someone previews drafts outside the Studio, so they can get back to the live site. */
export function DisableDraftMode() {
  const isPresentationTool = useIsPresentationTool()
  if (isPresentationTool !== false) return null

  return (
    <a
      href="/api/draft-mode/disable"
      className="fixed right-4 bottom-4 z-50 rounded-md bg-ink px-4 py-2 text-sm font-medium text-white shadow-lg"
    >
      Exit preview
    </a>
  )
}
