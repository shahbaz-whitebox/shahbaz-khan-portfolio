import { useCallback, useState } from "react"

export type Theme = "light" | "dark"

const STORAGE_KEY = "theme"

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  )

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark"
    document.documentElement.classList.toggle("dark", next === "dark")
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
    }
    setTheme(next)
  }, [theme])

  return { theme, toggleTheme }
}
