import { ChevronUp } from "lucide-react"
import { useState } from "react"

import timelineMarker from "@/assets/icons/timeline-marker.svg"
import { cn } from "@/lib/utils"

type ExperienceEntry = {
  role: string
  meta: string
  bullets: string[]
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Freelance | Senior Backend / AI Engineer",
    meta: "Full-time | 2021 – Present",
    bullets: [
      "Build custom backend APIs, integrations, automation systems, and AI-powered workflows.",
      "Work directly with clients from technical discovery through implementation and deployment.",
      "Design and implement integrations with third-party APIs and external business platforms.",
      "Develop data migration and synchronization scripts for large datasets.",
      "Build AI and LLM-powered workflows using OpenAI and related technologies.",
      "Handle authentication, API validation, background processing, error handling, and production troubleshooting.",
      "Help clients evaluate technical approaches and turn business requirements into practical solutions.",
    ],
  },
]

export function Experience() {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})

  return (
    <section id="experience" className="mx-auto w-[90%] lg:w-[70%] py-16">
      <h2 className="text-gradient">Experience</h2>
      <ol className="mt-8 space-y-10 border-l border-surface-card-border pl-8">
        {EXPERIENCE.map((entry) => {
          const isCollapsed = collapsed[entry.role]

          return (
            <li key={entry.role} className="relative">
              <img
                src={timelineMarker}
                alt=""
                className="absolute -top-2.5 -left-[calc(2rem+28px)] size-14"
              />

              <div className="flex items-start justify-between gap-4">
                <h3 className="text-heading-xs text-text-primary">{entry.role}</h3>
                <button
                  type="button"
                  aria-expanded={!isCollapsed}
                  aria-label={isCollapsed ? "Expand" : "Collapse"}
                  onClick={() =>
                    setCollapsed((prev) => ({ ...prev, [entry.role]: !prev[entry.role] }))
                  }
                  className="mt-1 text-text-tertiary transition-colors hover:text-text-primary"
                >
                  <ChevronUp
                    className={cn("size-4 transition-transform", isCollapsed && "rotate-180")}
                  />
                </button>
              </div>
              <p className="text-sm text-text-tertiary">{entry.meta}</p>

              {!isCollapsed && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-md text-text-secondary">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
