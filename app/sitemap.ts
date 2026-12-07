import { MetadataRoute } from 'next'
import { allPosts } from '@docube/generated'
import { getPostsPage } from '@/lib/posts'

export default function sitemap(): MetadataRoute.Sitemap {
  const { totalPages } = getPostsPage(1)

  return [
    {
      url: 'https://elliot00.com',
      priority: 1,
      lastModified: new Date(),
    },
    {
      url: 'https://elliot00.com/about',
      priority: 0.7,
    },
    {
      url: 'https://elliot00.com/posts',
      priority: 0.7,
    },
    ...Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => ({
      url: `https://elliot00.com/posts/page/${index + 2}`,
      priority: 0.5,
    })),
    ...allPosts.map((p) => ({
      url: `https://elliot00.com/posts/${p._meta.slug}`,
      lastModified: new Date(p.publishedAt),
    })),
  ]
}
