import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type Props = {
  currentPage: number
  totalPages: number
  basePath?: string
}

const LINK_CLASS =
  'inline-flex items-center gap-1 rounded-full px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-surface hover:text-foreground'
const DISABLED_CLASS = 'opacity-30'

function pageHref(basePath: string, page: number) {
  return page <= 1 ? basePath : `${basePath}/page/${page}`
}

function getPageItems(current: number, total: number): (number | 'gap')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1)
  }

  // 固定展示 5 个页码：1 … 中间三页 … 末页
  const items: (number | 'gap')[] = [1]
  const start = Math.max(2, Math.min(current - 1, total - 4))
  const end = Math.min(total - 1, Math.max(current + 1, 5))

  if (start > 2) items.push('gap')
  for (let page = start; page <= end; page += 1) items.push(page)
  if (end < total - 1) items.push('gap')
  items.push(total)

  return items
}

function PageNumber({
  page,
  current,
  basePath,
}: {
  page: number
  current: number
  basePath: string
}) {
  const isCurrent = page === current

  return (
    <li>
      <Link
        href={pageHref(basePath, page)}
        aria-label={`第 ${page} 頁`}
        aria-current={isCurrent ? 'page' : undefined}
        className={`inline-flex size-9 items-center justify-center rounded-full font-mono text-[12px] transition-colors ${
          isCurrent
            ? 'bg-foreground text-background'
            : 'text-muted-foreground hover:bg-surface hover:text-foreground'
        }`}
      >
        {String(page).padStart(2, '0')}
      </Link>
    </li>
  )
}

export default function Pagination({
  currentPage,
  totalPages,
  basePath = '/posts',
}: Props) {
  if (totalPages <= 1) return null

  const hasPrevious = currentPage > 1
  const hasNext = currentPage < totalPages

  return (
    <nav
      aria-label="分頁導覽"
      className="mt-12 flex items-center justify-between gap-3 border-t border-line pt-6"
    >
      {hasPrevious ? (
        <Link href={pageHref(basePath, currentPage - 1)} className={LINK_CLASS}>
          <ChevronLeft className="size-3.5" />
          上一頁
        </Link>
      ) : (
        <span aria-disabled className={`${LINK_CLASS} ${DISABLED_CLASS}`}>
          <ChevronLeft className="size-3.5" />
          上一頁
        </span>
      )}

      <ol className="hidden items-center gap-0.5 sm:flex">
        {getPageItems(currentPage, totalPages).map((item, index) =>
          item === 'gap' ? (
            <li
              key={`gap-${index}`}
              aria-hidden
              className="px-1 font-mono text-xs text-muted-foreground/50"
            >
              …
            </li>
          ) : (
            <PageNumber
              key={item}
              page={item}
              current={currentPage}
              basePath={basePath}
            />
          )
        )}
      </ol>

      <span className="font-mono text-[11px] tracking-wider text-muted-foreground sm:hidden">
        {String(currentPage).padStart(2, '0')} /{' '}
        {String(totalPages).padStart(2, '0')}
      </span>

      {hasNext ? (
        <Link href={pageHref(basePath, currentPage + 1)} className={LINK_CLASS}>
          下一頁
          <ChevronRight className="size-3.5" />
        </Link>
      ) : (
        <span aria-disabled className={`${LINK_CLASS} ${DISABLED_CLASS}`}>
          下一頁
          <ChevronRight className="size-3.5" />
        </span>
      )}
    </nav>
  )
}
