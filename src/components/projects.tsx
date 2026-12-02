import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

import { SkeletonImage } from "@/components/skeleton-image"
import { type Project, PROJECTS } from "@/lib/projects-data"
import { ROUTES } from "@/lib/routes"

function LaptopPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6">
      <div className="flex aspect-video w-full max-w-[280px] items-center justify-center rounded-lg border-4 border-text-primary bg-card px-4">
        <span className="text-center text-md font-semibold text-text-tertiary">
          {label}
        </span>
      </div>
      <div className="h-1.5 w-[70%] max-w-[220px] rounded-full bg-brand" />
    </div>
  )
}

export function ProjectCard({ slug, title, cardImage, bullets }: Project) {
  const shortLabel = title.split(" | ")[0]

  return (
    <Link
      to={ROUTES.projectDetail(slug)}
      className="group relative block overflow-hidden rounded-2xl border border-surface-card-border bg-card transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-2xl hover:shadow-brand/20"
    >
      <div className="aspect-video overflow-hidden border-b border-surface-card-border bg-surface-card p-6">
        {cardImage ? (
          <SkeletonImage
            src={cardImage}
            alt={title}
            wrapperClassName="h-full w-full"
            imgClassName="h-full w-full rounded-xl object-contain transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <LaptopPlaceholder label={shortLabel} />
        )}
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-gradient text-heading-xs">{title}</h3>
          <ArrowUpRight className="size-5 shrink-0 -translate-x-1 translate-y-1 text-brand opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
        </div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-md text-text-secondary">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </Link>
  )
}

export function Projects() {
  return (
    <section id="work" className="mx-auto w-[90%] lg:w-[70%] py-16">
      <h2 className="text-gradient">Latest Projects</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
    </section>
  )
}
