import {logoImage} from '@/lib/logoImage'

export const alt = 'Okwudor logo'
export const size = {width: 1200, height: 630}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return logoImage(size, 90)
}
