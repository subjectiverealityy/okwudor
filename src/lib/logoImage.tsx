import {ImageResponse} from 'next/og'

import {cachedSanity} from '@/sanity/live'
import {LOGO_QUERY} from '@/sanity/queries'

type LogoData = {siteName?: string; logo?: {url: string; width: number; height: number} | null}

/**
 * The site logo, whole and centred on white, on a canvas of any size and shape. Used for the
 * favicon and social previews so a rectangular logo is padded, never cropped.
 */
export async function logoImage({width, height}: {width: number; height: number}, margin: number) {
  const {data} = await cachedSanity({query: LOGO_QUERY, perspective: 'published', stega: false})
  const {siteName, logo} = (data ?? {}) as LogoData

  const scale = logo ? Math.min((width - 2 * margin) / logo.width, (height - 2 * margin) / logo.height) : 0
  const w = logo ? Math.round(logo.width * scale) : 0
  const h = logo ? Math.round(logo.height * scale) : 0

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#ffffff',
        }}
      >
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`${logo.url}?w=${Math.min(logo.width, w * 2)}&fm=png`} width={w} height={h} alt="" />
        ) : (
          <span style={{fontSize: Math.round(height * 0.6), fontWeight: 700, color: '#293377'}}>
            {(siteName || 'Okwudor').charAt(0)}
          </span>
        )}
      </div>
    ),
    {width, height},
  )
}
