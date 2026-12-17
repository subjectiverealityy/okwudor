'use client'

import {stegaClean} from 'next-sanity'
import {useRef, useState} from 'react'

import type {GalleryPhoto} from '@/sanity/types'

import {PhotoViewer} from './PhotoViewer'
import {SanityImage} from './SanityImage'

/** Photo cards that open full screen when clicked. `dark` is for use on the dark blue background. */
export function PhotoGrid({
  photos,
  sizes,
  dark = false,
  className = '',
}: {
  photos: GalleryPhoto[]
  sizes: string
  dark?: boolean
  className?: string
}) {
  const [current, setCurrent] = useState<number | null>(null)
  const viewer = useRef<HTMLDialogElement>(null)

  return (
    <>
      <ul className={`grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 ${className}`}>
        {photos.map((p, i) => (
          <li key={p._id} className={`flex flex-col rounded-xl p-3 sm:p-5 ${dark ? 'bg-white/8' : 'bg-white/70'}`}>
            <button
              type="button"
              aria-label={`View full screen: ${stegaClean(p.caption || p.image?.alt) || 'photo'}`}
              onClick={() => {
                setCurrent(i)
                viewer.current?.showModal()
              }}
              className={`relative block aspect-4/3 w-full cursor-zoom-in overflow-hidden rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 ${
                dark ? 'bg-white/5 focus-visible:outline-white' : 'bg-surface-alt focus-visible:outline-primary'
              }`}
            >
              <SanityImage image={p.image} fill sizes={sizes} className="object-contain" />
            </button>
            {p.caption && (
              <p
                className={`mt-3 text-center text-[0.8125rem] leading-snug font-medium sm:mt-4 ${
                  dark ? 'text-white/90' : 'text-ink'
                }`}
              >
                {p.caption}
              </p>
            )}
          </li>
        ))}
      </ul>
      <PhotoViewer ref={viewer} photos={photos} current={current} onChange={setCurrent} />
    </>
  )
}
