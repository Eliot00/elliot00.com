import React from 'react'

interface Props {
  slug: string
  title: string
}

const ROW_CLASS = 'grid gap-1 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-3'

const Copyright: React.FC<Props> = ({ slug, title }) => {
  const selfUrl = `https://elliot00.com/posts/${slug}`

  return (
    <aside className="my-8 rounded-xl border border-line bg-surface/60 p-5">
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
        <span aria-hidden className="size-1.5 rounded-full bg-primary" />
        版權聲明
      </div>

      <dl className="mt-4 space-y-1.5 text-[13px] leading-relaxed">
        <div className={ROW_CLASS}>
          <dt className="text-muted-foreground">標題</dt>
          <dd className="text-foreground/85">{title}</dd>
        </div>
        <div className={ROW_CLASS}>
          <dt className="text-muted-foreground">作者</dt>
          <dd className="text-foreground/85">Elliot</dd>
        </div>
        <div className={ROW_CLASS}>
          <dt className="text-muted-foreground">連結</dt>
          <dd className="break-all font-mono text-xs text-foreground/70">
            {selfUrl}
          </dd>
        </div>
        <div className={ROW_CLASS}>
          <dt className="text-muted-foreground">授權</dt>
          <dd>
            <a
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
              target="_blank"
              rel="noreferrer"
              className="text-primary underline decoration-primary/35 underline-offset-4 transition-colors hover:decoration-primary"
            >
              署名-非商业性使用-相同方式共享 4.0 国际
            </a>
          </dd>
        </div>
      </dl>
    </aside>
  )
}

export default Copyright
