import { allPosts } from '@docube/generated'
import { compareDesc, lightFormat } from 'date-fns'
import Link from 'next/link'
import { ArrowRight, RssIcon } from 'lucide-react'
import PostsList from '@/components/PostsList'
import ProjectsWall from '@/components/ProjectLink'
import SectionHeading from '@/components/SectionHeading'
import { AdBlock } from '@/components/Ads'

export default function Home() {
  const posts = allPosts
    .sort((a, b) =>
      compareDesc(new Date(a.publishedAt), new Date(b.publishedAt))
    )
    .slice(0, 5)

  const lastUpdated = posts[0]
    ? lightFormat(new Date(posts[0].publishedAt), 'yyyy-MM-dd')
    : undefined

  return (
    <div className="pb-2">
      <section className="pb-12 pt-12 sm:pb-16 sm:pt-20">
        <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
          <span aria-hidden className="size-1.5 rounded-full bg-primary" />
          自由軟件創作者
        </p>

        <h1 className="mt-5 font-display text-[2.75rem] font-bold leading-[1.08] tracking-[0.02em] sm:text-6xl">
          編碼與禪
        </h1>

        <p className="mt-5 max-w-md text-[15px] leading-[1.9] text-muted-foreground">
          致虛極，守靜篤。這裡記錄編程、開源工具，以及生活裡值得留下的片段。
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/posts"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-[13px] tracking-[0.02em] text-background transition-colors hover:bg-foreground/85"
          >
            閱讀文章
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
          <a
            href="/rss.xml"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-[13px] text-muted-foreground transition-colors hover:border-line-strong hover:text-foreground"
          >
            <RssIcon className="size-3.5" />
            RSS 訂閱
          </a>
        </div>

        {lastUpdated && (
          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/80">
            Since 2020
            <span aria-hidden className="mx-2">
              ·
            </span>
            最近更新 {lastUpdated}
          </p>
        )}
      </section>

      <PostsList
        title="文字"
        posts={posts}
        action={{ href: '/posts', text: '全部文章' }}
      />

      <div className="my-10">
        <AdBlock />
      </div>

      <section>
        <SectionHeading
          title="代碼"
          action={{
            href: 'https://github.com/Eliot00?tab=repositories',
            text: 'GitHub',
            external: true,
          }}
        />
        <ProjectsWall
          projects={[
            {
              title: 'liushu',
              description: '安全、自由的输入法',
              link: 'https://github.com/liushu-project/liushu',
            },
            {
              title: 'docube',
              description: 'A libre content SDK',
              link: 'https://codeberg.org/Elliot00/docube',
            },
            {
              title: 'mp-org',
              description: 'Org微信公众号排版工具',
              link: 'https://github.com/Eliot00/mp-org',
            },
          ]}
        />
      </section>
    </div>
  )
}
