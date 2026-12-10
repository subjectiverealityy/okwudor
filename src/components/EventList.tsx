'use client'

import Link from 'next/link'
import {CalendarPlus, Clock} from 'lucide-react'
import {stegaClean} from 'next-sanity'
import {useSyncExternalStore} from 'react'

import type {EventItem} from '@/sanity/types'

const TIME_ZONE = 'Africa/Lagos'
const GRACE_MS = 24 * 60 * 60 * 1000 // keep an event listed for 24 hours after it starts
const DEFAULT_DURATION_MS = 2 * 60 * 60 * 1000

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

const icsDate =(d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
const icsText = (s: string) => s.replace(/[\\,;]/g, (m) => `\\${m}`).replace(/\n/g, '\\n')

/** A calendar file (works with Google Calendar, Apple Calendar and Outlook). */
function calendarHref(event: EventItem) {
  const start = new Date(event.startsAt)
  const end = new Date(start.getTime() + DEFAULT_DURATION_MS)
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Okwudor//Events//EN',
    'BEGIN:VEVENT',
    `UID:${stegaClean(event._id)}@okwudor`,
    `DTSTAMP:${icsDate(start)}`,
    `DTSTART:${icsDate(start)}`,
    `DTEND:${icsDate(end)}`,
    `SUMMARY:${icsText(stegaClean(event.title) || 'Okwudor event')}`,
    `LOCATION:${icsText(stegaClean(event.location) || 'Okwudor, Njaba LGA, Imo State, Nigeria')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`
}

function fileName(event: EventItem) {
  return `${(stegaClean(event.title) || 'event').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`
}

/**
 * The server already only sends upcoming events. This also hides events that have passed
 * since the page was cached, so a stale page never lists an old event.
 *
 * - `learnMore` (home page): "Learn More" opens the event's blog post and is hidden when it has none.
 * - `calendar` (Events page): button adds the event to a calendar.
 */
export function EventList({
  events,
  emptyText,
  action = 'learnMore',
}: {
  events: EventItem[]
  emptyText?: string
  action?: 'learnMore' | 'calendar'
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

  const row = 'grid gap-4 p-5 md:grid-cols-[11.5rem_1fr_auto] md:items-center md:gap-6 md:px-6 md:py-[1.375rem]'

  const items = visible.map((event) => {
    const slug = stegaClean(event.postSlug)
    return (
      <li key={event._id} className={row}>
        <p className="flex items-center gap-2.5 text-base font-semibold text-ink">
          <Clock className="size-[1.125rem]" strokeWidth={2} aria-hidden />
          <time dateTime={event.startsAt}>{formatEventTime(event.startsAt)}</time>
        </p>
        <div>
          <h3 className="text-[0.9375rem] font-semibold text-ink">{event.title}</h3>
          <p className="mt-1 text-[0.9375rem] text-body">
            {formatEventDate(event.startsAt)}
            {event.location ? ` · ${event.location}` : ''}
          </p>
        </div>
        {action === 'learnMore' ? (
          slug && (
            <Link href={`/blog/${slug}`} className="btn btn-primary min-h-11 w-full px-5 text-sm md:w-auto">
              Learn More
            </Link>
          )
        ) : (
          <a href={calendarHref(event)} download={fileName(event)} className="btn btn-primary min-h-11 w-full px-5 text-sm md:w-auto">
            <CalendarPlus className="size-4" aria-hidden />
            Add to Calendar
          </a>
        )}
      </li>
    )
  })

  const actionHeading =
    action === 'calendar' ? 'Add to calendar' : visible.some((e) => stegaClean(e.postSlug)) ? 'Learn more' : ''

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      <div className="hidden grid-cols-[11.5rem_1fr_auto] gap-6 border-b border-line bg-[#f7f7fb] px-6 py-3 text-[0.6875rem] font-semibold tracking-[0.12em] text-body uppercase md:grid">
        <span>Time</span>
        <span>Day</span>
        <span className="text-right">{actionHeading}</span>
      </div>
      <ul className="divide-y divide-line">{items}</ul>
    </div>
  )
}
