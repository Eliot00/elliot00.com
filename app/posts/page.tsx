import PagedPosts from '@/components/PagedPosts'
import { type Metadata } from 'next'

export default function Posts() {
  return <PagedPosts page={1} />
}

export const metadata: Metadata = {
  title: '博客 - Elliot',
  description: '博客文章列表',
  alternates: {
    canonical: 'https://elliot00.com/posts',
  },
}
