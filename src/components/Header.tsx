import Link from 'next/link'
import {stegaClean} from 'next-sanity'

import {editAttr} from '@/sanity/dataAttribute'
import type {SiteSettings} from '@/sanity/types'

import {DesktopNav, MobileNav} from './NavLinks'
import {SanityImage} from './SanityImage'

export function Header({settings, editing}: {settings: SiteSettings | null; editing: boolean}) {
  const donateHref = stegaClean(settings?.donate?.href) || '/resources'
  const donate = settings?.donate?.label ? (
    <a
      href={donateHref}
      className="btn btn-primary min-h-11 px-5 text-[0.9375rem]"
      {...(donateHref.startsWith('http') ? {target: '_blank', rel: 'noopener noreferrer'} : {})}
    >
      {settings.donate.label}
    </a>
  ) : null

  return (
    <header className="sticky top-0 z-40 border-b border-primary bg-surface-alt">
      <div className="relative">
        <div className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center justify-between gap-6 px-5 md:px-8 lg:h-[6.25rem] lg:px-9">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${settings?.siteName ?? 'Okwudor'} home`}>
            <span
              className="relative size-10 shrink-0 overflow-hidden rounded-sm bg-white lg:size-12"
              data-sanity={editAttr(settings, 'logo', editing)}
            >
              <SanityImage image={settings?.logo} fill sizes="48px" className="object-contain" alt="" />
            </span>
            <span className="text-base font-semibold text-ink">{settings?.siteName}</span>
          </Link>

          <DesktopNav />

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">{donate}</div>
            <MobileNav donate={donate} />
          </div>
        </div>
      </div>
    </header>
  )
}
