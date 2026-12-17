import {PortableText, type PortableTextComponents} from '@portabletext/react'
import Link from 'next/link'
import {stegaClean} from 'next-sanity'
import type {PortableTextBlock} from 'sanity'

import {SanityImage} from './SanityImage'
import type {SanityImage as SanityImageValue} from '@/sanity/types'

function RichLink({href, children}: {href?: string; children: React.ReactNode}) {
  const url = stegaClean(href) || '#'
  const cls = 'font-medium text-primary underline underline-offset-2 hover:no-underline'
  if (url.startsWith('/')) {
    return (
      <Link href={url} className={cls}>
        {children}
      </Link>
    )
  }
  return (
    <a href={url} className={cls} {...(url.startsWith('http') ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>
      {children}
    </a>
  )
}

const base: PortableTextComponents = {
  block: {
    normal: ({children}) => <p>{children}</p>,
    // Small heading over a list or paragraph: extra space above, sits close to what follows.
    h3: ({children}) => <h3 className="-mb-2 pt-2 text-base font-semibold text-ink">{children}</h3>,
  },
  list: {
    bullet: ({children}) => <ul className="list-disc space-y-1 pl-5 marker:text-body/70">{children}</ul>,
    number: ({children}) => <ol className="list-decimal space-y-1 pl-5">{children}</ol>,
  },
  marks: {
    strong: ({children}) => <strong className="font-semibold text-ink">{children}</strong>,
    link: ({value, children}) => <RichLink href={value?.href}>{children}</RichLink>,
  },
}

const post: PortableTextComponents = {
  ...base,
  block: {
    normal: ({children}) => <p>{children}</p>,
    h2: ({children}) => <h2 className="pt-4 text-[2rem] leading-tight font-semibold text-ink">{children}</h2>,
    h3: ({children}) => <h3 className="pt-2 text-[1.375rem] leading-snug font-semibold text-ink">{children}</h3>,
    blockquote: ({children}) => (
      <blockquote className="border-l-[3px] border-primary pl-5 text-lg text-ink italic">{children}</blockquote>
    ),
  },
  types: {
    image: ({value}: {value: SanityImageValue & {caption?: string}}) => (
      <figure className="py-2">
        <SanityImage image={value} width={1360} height={900} sizes="(min-width: 768px) 680px, 100vw" className="h-auto w-full rounded-lg" />
        {value.caption && <figcaption className="mt-2 text-sm text-body">{value.caption}</figcaption>}
      </figure>
    ),
  },
}

/** Paragraphs, small headings, lists, bold, italic and links. Spacing and type come from the parent's classes. */
export function RichText({value, className = ''}: {value?: PortableTextBlock[] | null; className?: string}) {
  if (!value?.length) return null
  return (
    <div className={`space-y-4 ${className}`}>
      <PortableText value={value} components={base} />
    </div>
  )
}

export function PostBody({value}: {value?: PortableTextBlock[] | null}) {
  if (!value?.length) return null
  return (
    <div className="space-y-5 text-base leading-relaxed text-body">
      <PortableText value={value} components={post} />
    </div>
  )
}
