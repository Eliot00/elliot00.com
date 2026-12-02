'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { RssIcon } from 'lucide-react'
import logo from '@/app/icon.svg'
import { COMMON_CONTAINER_CLASS_NAME } from '@/lib/constants'

const LINKS = [
  {
    href: '/posts',
    text: '文章',
  },
  {
    href: '/archives',
    text: '歸檔',
  },
  {
    href: '/series',
    text: '文集',
  },
  {
    href: '/about',
    text: '關於',
  },
]

const NAV_LINK_CLASS =
  'group relative inline-flex items-center px-2 py-2 text-[13px] tracking-[0.08em] text-muted-foreground transition-colors hover:text-foreground sm:px-3 sm:text-sm'

export function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div
        className={`${COMMON_CONTAINER_CLASS_NAME} flex h-14 items-center justify-between gap-3 sm:h-16`}
      >
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="編碼與禪 · 首頁"
        >
          <Image
            src={logo}
            alt=""
            className="size-7 transition-transform duration-500 ease-out group-hover:rotate-[14deg]"
            priority
          />
          <span className="hidden font-display text-[15px] tracking-[0.2em] text-foreground/90 transition-colors group-hover:text-primary min-[400px]:inline">
            編碼與禪
          </span>
        </Link>

        <nav aria-label="主導航" className="-mr-1.5 flex items-center">
          {LINKS.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`)

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={NAV_LINK_CLASS}
              >
                {link.text}
                <span
                  aria-hidden
                  className={`absolute inset-x-2.5 -bottom-px h-px origin-left bg-primary transition-transform duration-300 ease-out sm:inset-x-3 ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            )
          })}

          <span aria-hidden className="mx-1.5 h-4 w-px bg-line" />

          <a
            href="/rss.xml"
            target="_blank"
            rel="noreferrer"
            className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-primary"
            aria-label="RSS 訂閱"
            title="RSS 訂閱"
          >
            <RssIcon className="size-4" />
          </a>
        </nav>
      </div>
    </header>
  )
}
