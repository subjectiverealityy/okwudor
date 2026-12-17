'use client'

import {stegaClean} from 'next-sanity'
import {useState} from 'react'

import type {GalleryPhoto} from '@/sanity/types'

import {PhotoGrid} from './PhotoGrid'

const TABS = [
  {value: 'education', label: 'Education'},
  {value: 'religion', label: 'Religion'},
  {value: 'leadership', label: 'Leadership'},
  {value: 'events', label: 'Events'},
  {value: 'others', label: 'Others'},
] as const

export function GalleryGrid({photos}: {photos: GalleryPhoto[]}) {
  const [tab, setTab] = useState<(typeof TABS)[number]['value']>('education')

  const shown = photos.filter((p) => stegaClean(p.category) === tab)

  return (
    <div className="rounded-2xl bg-chip p-4 sm:p-6 md:p-8">
      <div role="tablist" aria-label="Photo categories" className="flex flex-wrap gap-2">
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
          <PhotoGrid photos={shown} sizes="(min-width: 768px) 260px, 45vw" />
        ) : (
          <p className="py-10 text-center text-body">No photos in this category yet.</p>
        )}
      </div>
    </div>
  )
}
