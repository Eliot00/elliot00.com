import Link from 'next/link'
import { lightFormat } from 'date-fns'
import { type Post } from '@docube/generated'
import SectionHeading from '@/components/SectionHeading'
import type { ComponentProps } from 'react'

type Props = {
  posts: Post[]
  title?: string
  action?: ComponentProps<typeof SectionHeading>['action']
}

const PostsList: React.FC<Props> = ({ posts, title, action }) => {
  return (
    <section>
      {title && (
        <SectionHeading title={title} count={posts.length} action={action} />
      )}

      <ol className="divide-y divide-line border-b border-line">
        {posts.map((post) => (
          <li key={post._meta.slug} className="group py-5 sm:py-6">
            <div className="grid gap-x-6 gap-y-2 sm:grid-cols-[6.5rem_minmax(0,1fr)]">
              <time
                dateTime={post.publishedAt}
                className="pt-0.5 font-mono text-[11px] tracking-[0.08em] text-muted-foreground transition-colors group-hover:text-primary/80"
              >
                {lightFormat(new Date(post.publishedAt), 'yyyy-MM-dd')}
              </time>

              <div className="min-w-0">
                <h3 className="font-display text-[1.3rem] leading-snug tracking-[0.01em]">
                  <Link
                    href={`/posts/${post._meta.slug}`}
                    className="inline-flex items-baseline gap-2 transition-colors group-hover:text-primary"
                  >
                    {post.title}
                  </Link>
                </h3>

                {post.summary && (
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {post.summary}
                  </p>
                )}

                {post.tags.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.04em] text-muted-foreground">
                    {post.tags.map((tag) => (
                      <li key={tag}>
                        <Link
                          href={`/tags/${tag}`}
                          className="transition-colors hover:text-primary"
                        >
                          #{tag}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default PostsList
