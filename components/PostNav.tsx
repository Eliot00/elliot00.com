import Link from 'next/link'
import { lightFormat } from 'date-fns'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { type Post } from '@docube/generated'
import { getAdjacentPosts } from '@/lib/posts'

const CARD_CLASS =
  'group flex h-full flex-col gap-2 rounded-xl border border-line bg-surface/40 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-surface'

function PostCard({
  post,
  direction,
}: {
  post: Post
  direction: 'previous' | 'next'
}) {
  const isPrevious = direction === 'previous'

  return (
    <Link
      href={`/posts/${post._meta.slug}`}
      rel={isPrevious ? 'prev' : 'next'}
      className={`${CARD_CLASS} ${isPrevious ? '' : 'sm:items-end sm:text-right'}`}
    >
      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
        {isPrevious && <ArrowLeft className="size-3" aria-hidden />}
        {isPrevious ? '上一篇' : '下一篇'}
        {!isPrevious && <ArrowRight className="size-3" aria-hidden />}
      </span>

      <span className="line-clamp-2 font-display text-[15px] leading-snug text-foreground/90 transition-colors group-hover:text-primary">
        {post.title}
      </span>

      <time
        dateTime={post.publishedAt}
        className="font-mono text-[10px] tracking-[0.08em] text-muted-foreground/80"
      >
        {lightFormat(new Date(post.publishedAt), 'yyyy-MM-dd')}
      </time>
    </Link>
  )
}

export default function PostNav({ slug }: { slug: string }) {
  const { previous, next } = getAdjacentPosts(slug)

  if (!previous && !next) return null

  return (
    <nav aria-label="文章導覽" className="my-10 grid gap-3 sm:grid-cols-2">
      {previous ? (
        <PostCard post={previous} direction="previous" />
      ) : (
        <span aria-hidden className="hidden sm:block" />
      )}

      {next ? (
        <PostCard post={next} direction="next" />
      ) : (
        <span aria-hidden className="hidden sm:block" />
      )}
    </nav>
  )
}
