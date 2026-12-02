import { ArrowUpRight } from 'lucide-react'

export type ProjectsWallProps = {
  readonly projects: {
    readonly title: string
    readonly description: string
    readonly link: string
    readonly avatar?: string
  }[]
}

export default function ProjectsWall({ projects }: ProjectsWallProps) {
  return (
    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => {
        return (
          <a
            className="group flex flex-col rounded-xl border border-line bg-surface/50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-surface hover:shadow-[0_6px_24px_-16px_rgba(0,0,0,0.45)]"
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            <div className="flex items-start justify-between">
              <span className="grid size-9 place-items-center rounded-lg bg-primary-soft font-display text-base text-primary transition-transform duration-300 group-hover:rotate-3">
                {project.title.charAt(0).toUpperCase()}
              </span>
              <ArrowUpRight className="size-3.5 -translate-x-1 text-muted-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
            </div>

            <span className="mt-3.5 text-sm font-medium tracking-[0.01em]">
              {project.title}
            </span>
            <span className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
              {project.description}
            </span>
          </a>
        )
      })}
    </div>
  )
}
