import {logoImage} from '@/lib/logoImage'

export const size = {width: 180, height: 180}
export const contentType = 'image/png'

export default function AppleIcon() {
  return logoImage(size, 16)
}
