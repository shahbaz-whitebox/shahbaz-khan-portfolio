import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

import impactIcon from "@/assets/icons/Icon_margin.svg"
import { ProjectCard } from "@/components/projects"
import { ScreenshotCarousel } from "@/components/screenshot-carousel"
import { VideoModal } from "@/components/video-modal"
import { getProjectBySlug, PROJECTS } from "@/lib/projects-data"
import { ROUTES } from "@/lib/routes"
import { cn } from "@/lib/utils"
function useCaseStudiesPerPage() {
  const [perPage, setPerPage] = useState(() =>
    window.matchMedia("(min-width: 640px)").matches ? 2 : 1
  )

  useEffect(() => {
    const query = window.matchMedia("(min-width: 640px)")
    const onChange = () => setPerPage(query.matches ? 2 : 1)
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])

  return perPage
}
function RichText({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**") ? (
      <strong key={i} className="font-bold text-foreground">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  )
}

function MoreCaseStudies({ excludeSlug }: { excludeSlug: string }) {
  const others = PROJECTS.filter((project) => project.slug !== excludeSlug)
  const perPage = useCaseStudiesPerPage()
  const pageCount = Math.ceil(others.length / perPage)
  const [page, setPage] = useState(0)

  useEffect(() => {
    setPage(0)
  }, [perPage])

  const visible = others.slice(page * perPage, page * perPage + perPage)

  return (
    <section className="mx-auto w-[90%] lg:w-[70%] py-16">
      <h2 className="text-gradient">More Case Studies</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>

      {pageCount > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous case studies"
            onClick={() => setPage((p) => (p === 0 ? pageCount - 1 : p - 1))}
            className="flex size-9 items-center justify-center rounded-full bg-card text-text-primary shadow-sm transition-colors hover:bg-surface-card-border"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to case studies page ${i + 1}`}
                onClick={() => setPage(i)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === page ? "w-6 bg-brand" : "w-2 bg-surface-card-border"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next case studies"
            onClick={() => setPage((p) => (p === pageCount - 1 ? 0 : p + 1))}
            className="flex size-9 items-center justify-center rounded-full bg-card text-text-primary shadow-sm transition-colors hover:bg-surface-card-border"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      )}
    </section>
  )
}

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const project = getProjectBySlug(slug)
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  if (!project) {
    return (
      <section className="mx-auto flex min-h-[60vh] w-[90%] lg:w-[70%] flex-col items-center justify-center gap-4 pt-32 pb-24 text-center">
        <h1 className="text-text-primary">Project not found</h1>
        <Link
          to={ROUTES.home}
          className="mt-2 rounded-full bg-watch-intro-bg px-5 py-2 font-semibold text-text-primary transition-colors hover:bg-watch-intro-bg-hover"
        >
          Back to home
        </Link>
      </section>
    )
  }

  const { detail } = project

  if (!detail) {
    return (
      <>
        <div className="hero-gradient-bg">
          <section className="mx-auto flex w-[90%] lg:w-[70%] flex-col items-center gap-8 pt-32 pb-16 text-center">
            <p className="text-sm font-medium text-brand">
              Full case study coming soon
            </p>
            <h1 className="text-gradient-label max-w-3xl pb-1 text-[1.75rem] leading-none font-semibold sm:text-[2.75rem]">{project.title}</h1>

            {project.images.length > 0 && (
              <ScreenshotCarousel title={project.title} screenshots={project.images} />
            )}
          </section>
        </div>

        <section className="mx-auto w-[90%] lg:w-[70%] py-16">
          <h2 className="text-gradient">Overview</h2>
          <div className="mt-6 rounded-2xl border border-surface-card-border bg-surface-card p-6">
            <ul className="list-disc space-y-2 pl-5 text-text-secondary">
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        </section>

        <MoreCaseStudies excludeSlug={project.slug} />
      </>
    )
  }

  return (
    <>
      <div className="hero-gradient-bg">
        <section className="mx-auto flex w-[90%] lg:w-[70%] flex-col items-center gap-8 pt-32 pb-16 text-center">
          <h1 className="text-gradient-label max-w-3xl pb-1 text-[1.75rem] leading-none font-semibold sm:text-[2.75rem]">{detail.heroTitle.split("\n").map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}</h1>

          {detail.techStack && (
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start sm:gap-5">
              <span className="text-gradient-label text-base sm:mt-1.5 leading-normal font-medium">
                Tech Stack:
              </span>
              <div className="flex max-w-2xl flex-wrap justify-center gap-2">
                {detail.techStack.map((tech, i) => (
                  <span
                    key={`${tech}-${i}`}
                    className="rounded-full border border-pill-border bg-skills-pill-bg px-4 py-3 text-center text-[0.8125rem] leading-none font-normal text-skills-pill-text shadow-lg shadow-brand/10 transition duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:border-thumbnail-active-border hover:shadow-xl"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {detail.videoUrl && (
            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              className="flex items-center gap-3 rounded-full bg-watch-intro-bg py-2 pr-2 pl-5 font-semibold text-text-primary transition-colors hover:bg-watch-intro-bg-hover"
            >
              Video Overview
              <span className="flex size-8 items-center justify-center rounded-full bg-brand text-brand-foreground">
                <Play className="size-3.5 fill-current" />
              </span>
            </button>
          )}

          <ScreenshotCarousel
            title={project.title}
            screenshots={project.images}
            hideThumbnails={project.hideThumbnails}
            transparent={project.transparentCarousel}
          />
        </section>
      </div>

      <section id="overview" className="mx-auto w-[90%] lg:w-[70%] py-16">
        <h2 className="text-gradient">Overview</h2>
        <div className="mt-6 space-y-4 rounded-2xl border border-surface-card-border bg-card p-6 text-text-secondary">
          {detail.overview.split("\n\n").map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
      </section>

      {detail.solution.length > 0 && (
      <section id="solution" className="mx-auto w-[90%] lg:w-[70%] py-16">
        <h2 className="text-gradient">Solution</h2>
        <div className="mt-6 space-y-6">
          {detail.solution.map((block, i) => (
            <div
              key={i}
              className="rounded-2xl border border-surface-card-border bg-card p-6"
            >
              {block.label && (
                <p className="text-gradient-label mb-2 text-sm font-medium">
                  {block.label}
                </p>
              )}
              {block.heading && (
                <h3 className="text-heading-xs text-foreground">
                  {block.heading.split(/(\*\*[^*]+\*\*)/).map((part, j) =>
                    part.startsWith("**") ? (
                      <span key={j} className="text-brand-accent">
                        {part.slice(2, -2)}
                      </span>
                    ) : (
                      part
                    )
                  )}
                </h3>
              )}
              {block.description && (
                <div className="mt-3 space-y-4 text-text-secondary">
                  {block.description.split("\n\n").map((paragraph) => (
                    <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
                  ))}
                </div>
              )}
              {block.modules && (
                <>
                  <p className="mt-10 text-xs font-semibold tracking-wider text-text-tertiary uppercase">
                    {block.modulesLabel ?? "Key modules delivered"}
                  </p>
                  <ul className="mt-3 space-y-3 text-text-secondary">
                    {block.modules.map((module) => (
                      <li key={module} className="flex items-start gap-2">
                        <span className="bg-gradient-label mt-2 size-2 shrink-0 rounded-full" />
                        {module}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}

          {detail.callout && (
            <div className="rounded-r-xl border-l-4 border-brand bg-surface-card p-6 text-text-secondary">
              {detail.callout}
            </div>
          )}
        </div>
      </section>
      )}

      {detail.impact.length > 0 && (
      <section id="impact" className="mx-auto w-[90%] lg:w-[70%] py-16">
        <h2 className="text-gradient">Impact</h2>
        <ul className="mt-6 overflow-hidden rounded-2xl border border-surface-card-border bg-card">
          {detail.impact.map((item, i) => (
            <li
              key={item}
              className={cn(
                "flex items-start gap-3 p-5 text-text-secondary",
                i < detail.impact.length - 1 && "border-b border-surface-card-border"
              )}
            >
              <img src={impactIcon} alt="" className="h-5 w-4 shrink-0" />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      </section>
      )}

      <MoreCaseStudies excludeSlug={project.slug} />

      {detail.videoUrl && (
        <VideoModal
          open={isVideoOpen}
          onClose={() => setIsVideoOpen(false)}
          videoUrl={detail.videoUrl}
        />
      )}
    </>
  )
}

export default ProjectDetail
