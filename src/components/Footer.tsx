import Link from 'next/link'
import {stegaClean} from 'next-sanity'

import {editAttr} from '@/sanity/dataAttribute'
import type {SiteSettings} from '@/sanity/types'

import {FOOTER_LINKS} from './nav'
import {SanityImage} from './SanityImage'

export function Footer({settings, editing}: {settings: SiteSettings | null; editing: boolean}) {
  const contact = settings?.contact
  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="container-site pt-14 pb-8 md:pt-[4.5rem]">
        <div className="grid gap-10 md:grid-cols-[1fr_auto_auto] md:gap-x-16 lg:grid-cols-[1.15fr_1fr_auto]">
          <div className="max-w-xs">
            <Link href="/" className="inline-flex items-center gap-3">
              <span
                className="relative size-12 overflow-hidden rounded-sm bg-white"
                data-sanity={editAttr(settings, 'logo', editing)}
              >
                <SanityImage image={settings?.logo} fill sizes="48px" className="object-contain" alt="" />
              </span>
              <span className="text-[1.375rem] font-semibold">{settings?.siteName}</span>
            </Link>
            {settings?.description && (
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/72">{settings.description}</p>
            )}
          </div>

          <div>
            {contact?.heading && <h2 className="text-[0.9375rem] font-semibold">{contact.heading}</h2>}
            <ul className="mt-1 space-y-2 text-sm text-white/72">
              {contact?.address && <li>{contact.address}</li>}
              {contact?.contacts?.map((c) => (
                <li key={c._key} className="space-y-1 pt-2">
                  {c.name && <p className="font-semibold text-white">{c.name}</p>}
                  {c.phone && (
                    <p>
                      <a href={`tel:${stegaClean(c.phone).replace(/[^\d+]/g, '')}`} className="hover:text-white">
                        {c.phone}
                      </a>
                    </p>
                  )}
                  {c.email && (
                    <p>
                      <a href={`mailto:${stegaClean(c.email)}`} className="wrap-anywhere hover:text-white">
                        {c.email}
                      </a>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            {settings?.footerLinksHeading && (
              <h2 className="text-[0.9375rem] font-semibold">{settings.footerLinksHeading}</h2>
            )}
            <ul className="mt-3 space-y-2 text-sm text-white/72">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/14 pt-6 text-[0.8125rem] md:flex-row md:items-center md:justify-between">
          <p className="text-white/65">
            This website was built by{' '}Ogechukwu Onuora
            {/* <a
              href="https://subjectiverealityy.github.io/oge/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-white"
            >
              Ogechukwu Onuora
            </a> */}
            .
          </p>
          {settings?.copyright && (
            <p className="font-semibold tracking-[0.12em] text-white/70 uppercase">© {settings.copyright}</p>
          )}
        </div>
      </div>
    </footer>
  )
}
