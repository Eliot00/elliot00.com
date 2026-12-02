import groupBy from '@/lib/groupBy'
import range from '@/lib/range'
import Link from 'next/link'
import { yearToTaiSui } from '@/lib/time'
import { lightFormat } from 'date-fns'
import type { Metadata } from 'next'
import { allPosts } from '@docube/generated'

export const metadata: Metadata = {
  title: '归档 - Elliot',
}

const START = 2020

export default function Archives() {
  const articlesTimeline = getTimeline()
  const now = new Date()
  const years = range(START, now.getFullYear() + 1).reverse()

  return (
    <div className="pt-10">
      <header className="mb-12">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Timeline
        </p>
        <h1 className="mt-3 font-display text-3xl tracking-[0.02em]">歸檔</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          自 {START} 年起，共 {allPosts.length} 篇文章。
        </p>
      </header>

      <div className="flex flex-col gap-11">
        {years.map((year) => {
          const articlesOfThisYear = articlesTimeline[year]
          if (!articlesOfThisYear) {
            return null
          }

          return (
            <section key={year}>
              <h2 className="flex items-baseline gap-3 font-display text-2xl tracking-[0.02em]">
                {yearToTaiSui(year)}
                <span className="font-mono text-[11px] font-normal tracking-[0.2em] text-muted-foreground">
                  {year}
                </span>
              </h2>

              <ul className="mt-4 border-l border-line">
                {articlesOfThisYear
                  .toSorted((a, b) =>
                    b.publishedAt.localeCompare(a.publishedAt)
                  )
                  .map((article) => (
                    <li key={article._meta.slug} className="relative">
                      <Link
                        href={`/posts/${article._meta.slug}`}
                        className="group flex items-baseline gap-3 rounded-r-md py-2 pl-5 pr-2 transition-colors hover:bg-surface"
                      >
                        <span
                          aria-hidden
                          className="absolute left-0 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line-strong bg-background transition-colors group-hover:border-primary group-hover:bg-primary"
                        />
                        <time
                          dateTime={article.publishedAt}
                          className="shrink-0 font-mono text-[11px] tracking-[0.06em] text-muted-foreground"
                        >
                          {lightFormat(new Date(article.publishedAt), 'MM-dd')}
                        </time>
                        <span className="font-display text-[15px] leading-relaxed transition-colors group-hover:text-primary">
                          {article.title}
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}

function getTimeline() {
  return groupBy(allPosts, (item) => {
    const publishedAt = new Date(item.publishedAt)
    return publishedAt.getFullYear()
  })
}
