import type { FCWithChildren } from '@/lib/types'

export function Separator() {
  return <hr className="border-line" />
}

const Divider: FCWithChildren = (props) => {
  return (
    <div className="my-12 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
      <span className="h-px flex-1 bg-line" />
      <span>{props.children}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}

export default Divider
