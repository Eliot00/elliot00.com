import groupBy from '@/lib/groupBy'
import { Metadata } from 'next'
import { allPosts } from '@docube/generated'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '文集 - Elliot',
  description: "Elliot's blog.",
}

const Series: React.FC = () => {
  const series = getSeries()

  return (
    <div className="pt-10">
      <header className="mb-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Series
        </p>
        <h1 className="mt-3 font-display text-3xl tracking-[0.02em]">文集</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          按系列整理的連載與長篇。
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {Object.entries(series).map(([seriesName, articles]) => (
          <section
            key={seriesName}
            className="rounded-xl border border-line bg-surface/40 p-5 transition-colors hover:border-line-strong sm:p-6"
          >
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <h2 className="font-display text-xl tracking-[0.02em]">
                {seriesName}
              </h2>
              <span className="shrink-0 font-mono text-[11px] tracking-[0.1em] text-muted-foreground">
                {String(articles.length).padStart(2, '0')} 篇
              </span>
            </div>

            <ol className="mt-3 space-y-1.5">
              {articles.map((article, index) => (
                <li key={article._meta.slug} className="flex gap-3">
                  <span className="w-4 shrink-0 pt-1 font-mono text-[10px] text-muted-foreground/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Link
                    href={`/posts/${article._meta.slug}`}
                    className="text-[15px] leading-relaxed text-foreground/90 transition-colors hover:text-primary"
                  >
                    {article.title}
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  )
}

function getSeries() {
  return groupBy(allPosts, (item) => item.series)
}

export default Series
