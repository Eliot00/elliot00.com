import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-[11px] tracking-[0.4em] text-muted-foreground">
        404
      </p>
      <h1 className="mt-4 font-display text-4xl tracking-[0.04em]">
        此頁不存在
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        你要找的內容可能已被移動或刪除。
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-foreground px-5 py-2 text-[13px] text-background transition-colors hover:bg-foreground/85"
        >
          返回首頁
        </Link>
        <Link
          href="/posts"
          className="rounded-full border border-line px-4 py-2 text-[13px] text-muted-foreground transition-colors hover:border-line-strong hover:text-foreground"
        >
          瀏覽文章
        </Link>
      </div>
    </div>
  )
}
