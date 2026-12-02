'use client'

import { Check, Copy } from 'lucide-react'
import { type PropsWithoutRef, useState } from 'react'

export default function CopyCodeButton({
  code,
}: PropsWithoutRef<{ code: string }>) {
  const [isCopied, setIsCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setIsCopied(true)

    setTimeout(() => {
      setIsCopied(false)
    }, 2500)
  }

  return (
    <button
      className="absolute right-3 top-0 inline-flex -translate-y-1/2 items-center gap-1.5 rounded-full border border-line bg-background/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground backdrop-blur transition-colors hover:border-line-strong hover:text-foreground"
      title="複製代碼"
      aria-label="複製代碼"
      onClick={copy}
    >
      {isCopied ? (
        <>
          <Check className="size-3 text-primary" /> Copied
        </>
      ) : (
        <>
          <Copy className="size-3" /> Copy
        </>
      )}
    </button>
  )
}
