import { allPosts, type Post } from '@docube/generated'
import { compareDesc } from 'date-fns'

export const POSTS_PER_PAGE = 10

export function getSortedPosts() {
  return allPosts.toSorted((a, b) =>
    compareDesc(new Date(a.publishedAt), new Date(b.publishedAt))
  )
}

export function getPostsPage(page: number) {
  const posts = getSortedPosts()
  const totalPosts = posts.length
  const totalPages = Math.max(1, Math.ceil(totalPosts / POSTS_PER_PAGE))

  const currentPage = Math.min(Math.max(1, Math.trunc(page)), totalPages)
  const start = (currentPage - 1) * POSTS_PER_PAGE

  return {
    posts: posts.slice(start, start + POSTS_PER_PAGE),
    page: currentPage,
    totalPages,
    totalPosts,
  }
}

export function getAdjacentPosts(slug: string): {
  previous: Post | null
  next: Post | null
} {
  const posts = getSortedPosts()
  const index = posts.findIndex((post) => post._meta.slug === slug)

  if (index === -1) {
    return { previous: null, next: null }
  }

  return {
    // 列表按时间倒序：上一篇更早，下一篇更新
    previous: index < posts.length - 1 ? posts[index + 1] : null,
    next: index > 0 ? posts[index - 1] : null,
  }
}
