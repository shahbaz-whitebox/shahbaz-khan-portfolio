import { useEffect } from "react"
import { useLocation } from "react-router-dom"

// Client-side route changes don't reset scroll position the way a real page
// load does. Skips when there's a hash in the URL (e.g. "/#about") so it
// doesn't fight the Home page's own scroll-to-section effect.
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
