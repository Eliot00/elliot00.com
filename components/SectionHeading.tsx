import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

type Action = {
  href: string
  text: string
  external?: boolean
}

type Props = {
  title: string
  count?: number
  action?: Action
}

export default function SectionHeading({ title, count, action }: Props) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-line pb-2.5">
      <h2 className="flex items-baseline gap-2.5 font-display text-xl tracking-[0.04em] sm:text-[1.375rem]">
        {title}
        {count !== undefined && (
          <span className="font-mono text-[11px] font-normal tracking-widest text-muted-foreground">
            {String(count).padStart(2, '0')}
          </span>
        )}
      </h2>

      {action &&
        (action.external ? (
          <a
            href={action.href}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex shrink-0 items-center gap-1 pb-0.5 text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            {action.text}
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ) : (
          <Link
            href={action.href}
            className="group inline-flex shrink-0 items-center gap-1 pb-0.5 text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            {action.text}
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        ))}
    </div>
  )
}
