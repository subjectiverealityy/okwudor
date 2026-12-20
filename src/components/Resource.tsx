import Link from 'next/link'
import {stegaClean} from 'next-sanity'

import type {ResourceCard} from '@/sanity/types'

import {CopyButton} from './CopyButton'
import {RichText} from './RichText'

/** White card from the Resources page: label, heading, text, optional bank accounts and button. */
export function Resource({
  card,
  button,
  className = '',
}: {
  card?: ResourceCard | null
  button: {label: string; href: string} | null
  className?: string
}) {
  if (!card?.heading) return null
  const external = button?.href.startsWith('http')
  return (
    <article className={`rounded-xl border border-line bg-white p-6 md:p-12 ${className}`}>
      {card.eyebrow && <p className="eyebrow">{card.eyebrow}</p>}
      <h2 className="mt-3 text-[1.75rem] leading-tight font-medium text-ink md:text-[2.25rem]">{card.heading}</h2>
      <RichText value={card.body} className="mt-4 max-w-[60rem] text-sm leading-relaxed text-body md:text-[0.9375rem]" />
      {card.bankAccounts && card.bankAccounts.length > 0 && (
        <ul className="mt-6 grid max-w-[44rem] gap-4 sm:grid-cols-2">
          {card.bankAccounts.map((a) => (
            <li key={a._key} className="rounded-lg bg-surface-alt p-5">
              <p className="leading-tight font-semibold text-ink">{a.accountName}</p>
              <p className="text-sm text-body">{a.bank}</p>
              {a.accountNumber && (
                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="text-sm text-body">
                    Account number
                    <span className="block text-base leading-tight font-semibold tracking-wide text-ink tabular-nums">
                      {a.accountNumber}
                    </span>
                  </p>
                  <CopyButton text={stegaClean(a.accountNumber)} label={`Copy account number ${stegaClean(a.accountNumber)}`} />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {button && (
        <Link
          href={button.href}
          className="btn btn-primary mt-6 min-h-11 px-6 text-sm"
          {...(external ? {target: '_blank', rel: 'noopener noreferrer'} : {})}
        >
          {button.label}
        </Link>
      )}
    </article>
  )
}
