'use client'

import { ArrowUpIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

export function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false)

  const handleScroll = () => {
    setIsVisible(window.scrollY > 320)
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <button
      type="button"
      aria-label="回到頂部"
      className={`fixed bottom-6 right-5 z-50 grid size-10 place-items-center rounded-full border border-line bg-background/80 text-muted-foreground shadow-sm backdrop-blur transition-all duration-300 ease-out hover:border-line-strong hover:text-foreground sm:right-8 ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
    >
      <ArrowUpIcon className="size-4" />
    </button>
  )
}
