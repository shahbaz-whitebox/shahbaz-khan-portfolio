import { useEffect } from "react"

import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { Skills } from "@/components/skills"

export function Home() {
  useEffect(() => {
    if (!location.hash) return
    document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <>
      <div className="hero-gradient-bg">
        <Hero />
      </div>
      <About />
      <Projects />
      <Experience />
      <Skills />
    </>
  )
}

export default Home
