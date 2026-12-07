import PostsList from '@/components/PostsList'
import Pagination from '@/components/Pagination'
import { getPostsPage } from '@/lib/posts'

export default function PagedPosts({ page }: { page: number }) {
  const {
    posts,
    totalPages,
    totalPosts,
    page: currentPage,
  } = getPostsPage(page)

  return (
    <div className="pt-10">
      <header className="mb-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Posts
        </p>
        <h1 className="mt-3 font-display text-3xl tracking-[0.02em]">文章</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          共 {totalPosts} 篇，按發佈時間倒序排列
          {totalPages > 1 && (
            <>
              <span aria-hidden className="mx-2 text-line-strong">
                /
              </span>
              第 <span className="font-mono">{currentPage}</span> /{' '}
              <span className="font-mono">{totalPages}</span> 頁
            </>
          )}
        </p>
      </header>

      <PostsList posts={posts} />

      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </div>
  )
}
