'use client'

import {ChevronLeft, ChevronRight, X} from 'lucide-react'
import {useLayoutEffect, type RefObject} from 'react'

import type {GalleryPhoto} from '@/sanity/types'

import {SanityImage} from './SanityImage'

const BUTTON =
  'flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

/**
 * Full-screen view of one photo, with previous/next. Open it with `ref.current.showModal()`.
 * A native <dialog> handles Esc, keeps focus inside, and returns focus to the photo on close.
 */
export function PhotoViewer({
  ref,
  photos,
  current,
  onChange,
}: {
  ref: RefObject<HTMLDialogElement | null>
  photos: GalleryPhoto[]
  current: number | null
  onChange: (index: number | null) => void
}) {
  // Next.js keeps pages you leave mounted but hidden. Close the viewer when that happens (e.g. the
  // back button while a photo is open), or the hidden dialog keeps the site unscrollable and untappable.
  useLayoutEffect(() => {
    const dialog = ref.current
    return () => dialog?.close()
  }, [ref])

  const photo = current === null ? undefined : photos[current]
  const many = photos.length > 1
  const close = () => ref.current?.close()
  const step = (by: number) => {
    if (current !== null && many) onChange((current + by + photos.length) % photos.length)
  }

  return (
    <dialog
      ref={ref}
      data-photo-viewer
      aria-label="Photo viewer"
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1)
        if (e.key === 'ArrowRight') step(1)
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-hidden bg-black text-white open:flex"
    >
      <div className="flex shrink-0 items-center justify-between p-3 sm:p-4">
        <p className="pl-1 text-sm text-white/70" aria-live="polite">
          {photo && many && `${current! + 1} of ${photos.length}`}
        </p>
        <button type="button" onClick={close} aria-label="Close" className={BUTTON}>
          <X className="size-5" aria-hidden />
        </button>
      </div>

      <div className="relative min-h-0 flex-1 cursor-zoom-out" onClick={close}>
        {photo && (
          <SanityImage key={photo._id} image={photo.image} fill sizes="100vw" loading="eager" className="object-contain" />
        )}
      </div>

      <div className="flex min-h-[4.25rem] shrink-0 items-center justify-between gap-4 p-3 sm:p-4">
        {many && (
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={BUTTON}>
            <ChevronLeft className="size-5" aria-hidden />
          </button>
        )}
        <p className="flex-1 text-center text-sm leading-snug font-medium sm:text-base">{photo?.caption}</p>
        {many && (
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className={BUTTON}>
            <ChevronRight className="size-5" aria-hidden />
          </button>
        )}
      </div>
    </dialog>
  )
}
