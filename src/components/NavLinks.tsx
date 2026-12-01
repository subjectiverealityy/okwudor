'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect, useState, type ReactNode} from 'react'
import {Menu, X} from 'lucide-react'

import {NAV} from './nav'

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

export function DesktopNav() {
  const pathname = usePathname()
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-7">
        {NAV.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`text-[0.9375rem] font-medium underline-offset-[6px] transition-colors hover:text-primary ${
                  active ? 'text-ink underline decoration-primary decoration-[1.5px]' : 'text-ink/90'
                }`}
              >
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** Hamburger menu for tablet and phone. `donate` is the server-rendered donation button. */
export function MobileNav({donate}: {donate: ReactNode}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)

  // Close the menu after navigating.
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="-mr-2 grid size-10 place-items-center rounded-md text-ink hover:bg-surface-alt"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-t border-line bg-surface-alt shadow-[0_12px_24px_-12px_rgb(52_63_82/0.25)]"
        >
          <nav aria-label="Main" className="container-site py-4">
            <ul className="flex flex-col">
              {NAV.map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`block rounded-md px-2 py-3 text-base font-medium ${
                        active ? 'bg-surface-alt text-primary' : 'text-ink'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <div className="mt-3 border-t border-line pt-4 [&>a]:w-full">{donate}</div>
          </nav>
        </div>
      )}
    </div>
  )
}
