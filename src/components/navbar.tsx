import { Menu, Moon, Sun, X } from "lucide-react"
import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"

import profilePhoto from "@/assets/profile-photo.svg"
import { NAV_LINKS } from "@/lib/nav-links"
import { ROUTES } from "@/lib/routes"
import { useTheme } from "@/lib/use-theme"
import { cn } from "@/lib/utils"

const HOME_SECTION_IDS = ["about", "work", "experience"]
// A detail page has no home sections, so its own sections stand in for them by
// position: scrolling Overview -> Solution -> Impact lights up About -> Work -> Experience.
const DETAIL_SECTION_IDS = ["overview", "solution", "impact"]

// Picks the last section whose top has scrolled past the navbar, rather than
// requiring a section to overlap a fixed band mid-viewport (IntersectionObserver's
// rootMargin approach) — that failed for the last tracked section on a page:
// once you jump to it there's not always enough page left below to scroll it
// into that band, so it never reported as intersecting.
function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string | null>(sectionIds[0] ?? null)

  useEffect(() => {
    const NAVBAR_OFFSET = 120

    function updateActiveSection() {
      let current = sectionIds[0]
      for (const id of sectionIds) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= NAVBAR_OFFSET) {
          current = id
        }
      }
      setActiveId(current)
    }

    updateActiveSection()
    window.addEventListener("scroll", updateActiveSection, { passive: true })
    return () => window.removeEventListener("scroll", updateActiveSection)
  }, [sectionIds])

  return activeId
}

type MobileLink = {
  label: string
  href: string
  isActive: boolean
  external: boolean
}

export function Navbar() {
  const { pathname } = useLocation()
  const isDetailRoute = pathname.startsWith("/project/")
  const sectionIds = isDetailRoute ? DETAIL_SECTION_IDS : HOME_SECTION_IDS
  const currentSectionId = useActiveSection(sectionIds)
  const activeId = HOME_SECTION_IDS[sectionIds.indexOf(currentSectionId ?? "")] ?? null
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const mobileLinks: MobileLink[] = NAV_LINKS.map((link) => {
    const isSectionLink = link.href.includes("#")
    return {
      label: link.label,
      href: link.href,
      isActive: isSectionLink && link.href.split("#")[1] === activeId,
      external: !isSectionLink,
    }
  })

  return (
    <header className="fixed inset-x-0 top-4 z-50 mx-auto flex w-[90%] items-center justify-between rounded-full border border-surface-card-border bg-card/60 p-3 backdrop-blur-md lg:w-[70%]">
      <a href={ROUTES.home} className="flex items-center gap-2 pl-1">
        <img
          src={profilePhoto}
          alt="Shahbaz Khan"
          className="size-9 rounded-full object-cover object-top"
        />
        <span className="flex flex-col leading-tight">
          <span className="text-gradient font-bold">Shahbaz Khan</span>
          <span className="text-xs text-text-tertiary">Backend & AI Engineer</span>
        </span>
      </a>

      <nav className="hidden items-center gap-1 md:flex">
        {NAV_LINKS.map((link) => {
          const isSectionLink = link.href.includes("#")
          const sectionId = isSectionLink ? link.href.split("#")[1] : null
          const isActive = sectionId !== null && sectionId === activeId

          return (
            <a
              key={link.label}
              href={link.href}
              target={isSectionLink ? undefined : "_blank"}
              rel={isSectionLink ? undefined : "noopener noreferrer"}
              className={cn(
                "rounded-full px-4 py-2 text-md font-medium transition-colors",
                isActive
                  ? "bg-card text-text-primary shadow-sm"
                  : "text-text-tertiary hover:text-text-primary"
              )}
            >
              {link.label}
            </a>
          )
        })}
      </nav>

      <button
        type="button"
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        onClick={toggleTheme}
        className="ml-auto flex size-9 items-center justify-center rounded-full bg-card text-text-primary transition-colors hover:bg-surface-card-border md:ml-0"
      >
        {theme === "dark" ? <Moon className="size-4" /> : <Sun className="size-4" />}
      </button>

      <button
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
        className="ml-2 flex size-9 items-center justify-center rounded-full bg-card text-text-primary md:hidden"
      >
        {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
      </button>

      {menuOpen && (
        <nav className="absolute inset-x-0 top-full mt-2 flex flex-col gap-1 rounded-3xl border border-surface-card-border bg-card p-3 shadow-lg md:hidden">
          {mobileLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "rounded-full px-4 py-3 text-md font-medium transition-colors",
                link.isActive
                  ? "bg-surface-card text-text-primary"
                  : "text-text-tertiary hover:text-text-primary"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
