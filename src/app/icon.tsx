import {logoImage} from '@/lib/logoImage'

export const size = {width: 64, height: 64}
export const contentType = 'image/png'

export default function Icon() {
  return logoImage(size, 2)
}
