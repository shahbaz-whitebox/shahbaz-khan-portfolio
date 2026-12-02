import { Route, Routes } from "react-router-dom"
import { RootLayout } from "@/components/layout/root-layout"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Home } from "@/pages/home"
import { ProjectDetail } from "@/pages/project-detail"
export function App() {
  return (
    <>
     <ScrollToTop />
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="project/:slug" element={<ProjectDetail />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
