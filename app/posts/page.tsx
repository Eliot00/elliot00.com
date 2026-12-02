import PostsList from '@/components/PostsList'
import { allPosts } from '@docube/generated'
import { compareDesc } from 'date-fns'
import { type Metadata } from 'next'

export default function Posts() {
  const posts = allPosts.sort((a, b) =>
    compareDesc(new Date(a.publishedAt), new Date(b.publishedAt))
  )

  return (
    <div className="pt-10">
      <header className="mb-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Posts
        </p>
        <h1 className="mt-3 font-display text-3xl tracking-[0.02em]">文章</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          共 {posts.length} 篇，按發佈時間倒序排列。
        </p>
      </header>

      <PostsList posts={posts} />
    </div>
  )
}

export const metadata: Metadata = {
  title: '博客 - Elliot',
  description: '博客文章列表',
}
