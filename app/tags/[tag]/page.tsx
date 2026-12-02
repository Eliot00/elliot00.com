import { allPosts } from '@docube/generated'
import { notFound } from 'next/navigation'
import PostsList from '@/components/PostsList'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tags - Elliot',
}

type Props = {
  params: Promise<{ tag: string }>
}

export default async function TaggedPosts(props: Props) {
  const params = await props.params
  const tag = decodeURIComponent(params.tag)
  const posts = allPosts.filter((post) => post.tags.includes(tag))

  if (!posts.length) {
    notFound()
  }

  return (
    <div className="pt-10">
      <header className="mb-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Tag
        </p>
        <h1 className="mt-3 font-display text-3xl tracking-[0.02em]">#{tag}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          共 {posts.length} 篇
        </p>
      </header>

      <PostsList posts={posts} />
    </div>
  )
}

export async function generateStaticParams() {
  const allTags = allPosts.flatMap((post) => post.tags)
  const uniqueTags = Array.from(new Set(allTags))

  return uniqueTags.map((tag) => ({ tag }))
}
