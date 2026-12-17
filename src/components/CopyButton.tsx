'use client'

import {Check, Copy} from 'lucide-react'
import {useState} from 'react'

/** Small button that copies `text` to the clipboard and briefly shows "Copied". */
export function CopyButton({text, label}: {text: string; label: string}) {
  const [copied, setCopied] = useState(false)

  return (
    <button
      type="button"
      aria-label={label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        } catch {
          // Clipboard blocked (e.g. not https): the number is still visible to copy by hand.
        }
      }}
      className="btn btn-outline min-h-10 shrink-0 gap-1.5 px-3 text-sm"
    >
      {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
    </button>
  )
}
