import { GithubIcon, XIcon } from '@/components/icons'
import { COMMON_CONTAINER_CLASS_NAME } from '@/lib/constants'

const ICON_CLASS =
  'inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-foreground [&_svg]:size-[18px]'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-surface/40">
      <div
        className={`${COMMON_CONTAINER_CLASS_NAME} flex flex-col items-start gap-4 py-8 sm:flex-row sm:items-center sm:justify-between`}
      >
        <p className="text-[11px] tracking-[0.06em] text-muted-foreground">
          <span className="font-mono">© 2020–{year}</span> Elliot
          <span aria-hidden className="mx-2 text-line-strong">
            /
          </span>
          內容採用 CC BY-NC-SA 4.0 授權
        </p>

        <div className="-my-1 flex items-center gap-0.5 sm:-mr-2">
          <a
            className={ICON_CLASS}
            href="https://github.com/Eliot00"
            aria-label="GitHub"
            rel="me"
          >
            <GithubIcon />
          </a>
          <a
            className={ICON_CLASS}
            href="https://x.com/CoderElliot"
            aria-label="X"
            rel="me"
          >
            <XIcon />
          </a>
        </div>
      </div>
    </footer>
  )
}
