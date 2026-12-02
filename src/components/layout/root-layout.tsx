import { Outlet } from "react-router-dom"

import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"

export function RootLayout() {
  return (
    <div className="min-h-svh">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
