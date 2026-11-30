'use client'

import Link from 'next/link'
import {Clock} from 'lucide-react'
import {useSyncExternalStore} from 'react'

import type {EventItem} from '@/sanity/types'

const TIME_ZONE = 'Africa/Lagos'
const GRACE_MS = 6 * 60 * 60 * 1000 // keep an event listed for 6 hours after it starts

const loadedAt = Date.now()
const subscribe = () => () => {}

/** Time the page loaded in the browser (null while rendering on the server). */
function useNow() {
  return useSyncExternalStore(subscribe, () => loadedAt, () => null)
}

function ordinal(n: number) {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return n + (s[(v - 20) % 10] || s[v] || s[0])
}

export function formatEventTime(iso: string) {
  return new Intl.DateTimeFormat('en-US', {timeZone: TIME_ZONE, hour: '2-digit', minute: '2-digit', hour12: true}).format(
    new Date(iso),
  )
}

export function formatEventDate(iso: string) {
  const parts = new Intl.DateTimeFormat('en-GB', {timeZone: TIME_ZONE, day: 'numeric', month: 'long', year: 'numeric'})
    .formatToParts(new Date(iso))
    .reduce<Record<string, string>>((acc, p) => ({...acc, [p.type]: p.value}), {})
  return `${ordinal(Number(parts.day))} ${parts.month} ${parts.year}`
}

/**
 * The server already only sends upcoming events. This also hides events that have passed
 * since the page was cached, so a stale page never lists an old event.
 */
export function EventList({
  events,
  emptyText,
  learnMoreHref = '/events',
}: {
  events: EventItem[]
  emptyText?: string
  learnMoreHref?: string
}) {
  const now = useNow()
  const visible = now === null ? events : events.filter((e) => new Date(e.startsAt).getTime() + GRACE_MS > now)

  if (visible.length === 0) {
    return (
      <p className="rounded-xl border border-line bg-white px-6 py-8 text-center text-[0.9375rem] text-body">
        {emptyText || 'There are no upcoming events right now. Please check back soon.'}
      </p>
    )
  }

  return (
    <ul className="space-y-3.5">
      {visible.map((event) => (
        <li
          key={event._id}
          className="grid gap-4 rounded-xl border border-line bg-white p-5 md:grid-cols-[11.5rem_1fr_auto] md:items-center md:gap-6 md:py-[1.375rem] md:pr-6 md:pl-6"
        >
          <p className="flex items-center gap-2.5 text-base font-semibold text-ink">
            <Clock className="size-[1.125rem] text-ink" strokeWidth={2} aria-hidden />
            <time dateTime={event.startsAt}>{formatEventTime(event.startsAt)}</time>
          </p>
          <div>
            <h3 className="text-[0.9375rem] font-semibold text-ink">{event.title}</h3>
            <p className="mt-1 text-[0.9375rem] text-body">
              {formatEventDate(event.startsAt)}
              {event.location ? ` · ${event.location}` : ''}
            </p>
          </div>
          <Link href={learnMoreHref} className="btn btn-primary min-h-11 w-full px-5 text-sm md:w-auto">
            Learn More
          </Link>
        </li>
      ))}
    </ul>
  )
}
