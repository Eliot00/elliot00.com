import { notFound, permanentRedirect } from 'next/navigation'
import { type Metadata } from 'next'
import PagedPosts from '@/components/PagedPosts'
import { getPostsPage } from '@/lib/posts'

type Props = {
  params: Promise<{ page: string }>
}

export default async function PostsPage({ params }: Props) {
  const { page } = await params
  const pageNumber = Number(page)

  if (!Number.isInteger(pageNumber) || pageNumber < 1) notFound()
  if (pageNumber === 1) permanentRedirect('/posts')

  const { totalPages } = getPostsPage(pageNumber)

  if (pageNumber > totalPages) notFound()

  return <PagedPosts page={pageNumber} />
}

export async function generateStaticParams() {
  const { totalPages } = getPostsPage(1)

  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => ({
    page: String(index + 2),
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params
  const pageNumber = Number(page)

  return {
    title: `文章 · 第 ${pageNumber} 頁 - Elliot`,
    description: `博客文章列表，第 ${pageNumber} 頁`,
    alternates: {
      canonical: `https://elliot00.com/posts/page/${pageNumber}`,
    },
  }
}
