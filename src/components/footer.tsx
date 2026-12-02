import profilePhoto from "@/assets/profile-photo.svg"
import { NAV_LINKS } from "@/lib/nav-links"

export function Footer() {
  return (
    <footer className="bg-surface-footer">
      <div className="mx-auto flex w-[90%] lg:w-[70%] flex-col items-start gap-8 py-12 sm:flex-row sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={profilePhoto}
              alt="Shahbaz Khan"
              className="size-10 shrink-0 rounded-full object-cover object-top"
            />
            <p className="text-gradient font-bold text-lg">Shahbaz Khan</p>
          </div>
          <p className="mt-3 text-sm leading-[1.657] font-medium text-text-secondary">
            Senior Full Stack & AI Engineer building scalable web
            <br />
            applications and AI-driven solutions for modern businesses.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-wider text-text-tertiary uppercase">
            Navigate
          </p>
          <nav className="mt-3 flex font-medium flex-wrap gap-6">
            {NAV_LINKS.map((link) => {
              const isSectionLink = link.href.includes("#")

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isSectionLink ? undefined : "_blank"}
                  rel={isSectionLink ? undefined : "noopener noreferrer"}
                  className="text-sm leading-none text-text-secondary hover:text-text-primary"
                >
                  {link.label}
                </a>
              )
            })}
          </nav>
        </div>
      </div>
    </footer>
  )
}
