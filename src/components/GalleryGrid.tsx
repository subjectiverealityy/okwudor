'use client'

import {stegaClean} from 'next-sanity'
import {useState} from 'react'

import type {GalleryPhoto} from '@/sanity/types'

import {SanityImage} from './SanityImage'

const TABS = [
  {value: 'education', label: 'Education'},
  {value: 'religion', label: 'Religion'},
  {value: 'leadership', label: 'Leadership'},
  {value: 'events', label: 'Events'},
  {value: 'others', label: 'Others'},
  {value: 'latest', label: 'Latest'},
] as const

const LATEST_COUNT = 12

export function GalleryGrid({photos}: {photos: GalleryPhoto[]}) {
  const [tab, setTab] = useState<(typeof TABS)[number]['value']>('education')

  // `photos` arrive newest first, so "Latest" is just the first few.
  const shown = tab === 'latest' ? photos.slice(0, LATEST_COUNT) : photos.filter((p) => stegaClean(p.category) === tab)

  return (
    <div className="rounded-2xl bg-surface-alt p-4 sm:p-6 md:p-8">
      <div role="tablist" aria-label="Photo categories" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {TABS.map((t) => (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={tab === t.value}
            onClick={() => setTab(t.value)}
            className={`min-h-10 shrink-0 rounded-md px-4 text-sm font-semibold transition-colors ${
              tab === t.value ? 'bg-white text-ink shadow-sm' : 'bg-primary text-white hover:bg-primary/90'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="mx-auto mt-6 max-w-[56rem] md:mt-8">
        {shown.length ? (
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
            {shown.map((p) => (
              <li key={p._id} className="flex flex-col rounded-xl bg-chip/70 p-3 sm:p-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-chip">
                  <SanityImage image={p.image} fill sizes="(min-width: 768px) 260px, 45vw" className="object-cover" />
                </div>
                {p.caption && (
                  <p className="mt-3 text-center text-[0.8125rem] leading-snug font-medium text-ink sm:mt-4">{p.caption}</p>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-10 text-center text-body">No photos in this category yet.</p>
        )}
      </div>
    </div>
  )
}
