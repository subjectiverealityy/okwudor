import {Image, type ImageProps} from 'next-sanity/image'

import {dataset, projectId} from '@/sanity/env'
import type {SanityImage as SanityImageValue} from '@/sanity/types'

type Props = Omit<ImageProps, 'src' | 'alt' | 'projectId' | 'dataset'> & {
  image: SanityImageValue | null | undefined
  alt?: string
}

/** Sanity image served from Sanity's image CDN (resized and converted to AVIF/WebP). */
export function SanityImage({image, alt, ...props}: Props) {
  if (!image?.asset) return null
  return (
    <Image
      src={image}
      projectId={projectId}
      dataset={dataset}
      alt={alt ?? image.alt ?? ''}
      {...props}
    />
  )
}
