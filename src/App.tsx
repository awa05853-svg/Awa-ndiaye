import { useCallback, useEffect, useState } from "react"
import { MotionConfig } from "framer-motion"
import { PortfolioProvider } from "./context/PortfolioContext"
import Preloader from "./components/Preloader"
import CustomCursor from "./components/CustomCursor"
import Navbar from "./components/Navbar"
import HeroSection from "./components/HeroSection"
import AboutSection from "./components/AboutSection"
import SkillsSection from "./components/SkillsSection"
import ProjectsSection from "./components/ProjectsSection"
import ExperienceSection from "./components/ExperienceSection"
import ContactSection from "./components/ContactSection"
import AdminPanel from "./components/AdminPanel"

export default function App() {
  const [introDone, setIntroDone] = useState(false)
  const [adminOpen, setAdminOpen] = useState(() => {
    if (typeof window === "undefined") return false
    return window.location.hash === "#admin"
  })

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true)
  }, [])

  const openAdmin = useCallback(() => {
    setAdminOpen(true)
    if (window.location.hash !== "#admin") {
      window.history.replaceState(null, "", "#admin")
    }
  }, [])

  const closeAdmin = useCallback(() => {
    setAdminOpen(false)
    if (window.location.hash === "#admin") {
      window.history.replaceState(null, "", window.location.pathname)
    }
  }, [])

  // Accès par hash #admin ou raccourci clavier Ctrl + Shift + A
  useEffect(() => {
    const onHashChange = () => {
      setAdminOpen(window.location.hash === "#admin")
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault()
        setAdminOpen((prev) => {
          const next = !prev
          window.history.replaceState(
            null,
            "",
            next ? "#admin" : window.location.pathname
          )
          return next
        })
      }
    }
    window.addEventListener("hashchange", onHashChange)
    window.addEventListener("keydown", onKeyDown)
    return () => {
      window.removeEventListener("hashchange", onHashChange)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [])

  return (
    <PortfolioProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#FFFFFF] text-[#171717] font-sans antialiased">
          {/* Skip link for keyboard accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-[#171717] focus:text-[#FFFFFF] focus:text-xs focus:font-mono focus:uppercase focus:tracking-widest"
          >
            Aller au contenu principal
          </a>

          {/* Cinematic intro curtain */}
          <Preloader onComplete={handleIntroComplete} />

          {/* Desktop magnetic custom cursor (hidden when Admin Studio is open) */}
          {!adminOpen && <CustomCursor />}

          {/* Editorial floating navigation & overlay */}
          <Navbar />

          <main id="main-content">
            <HeroSection ready={introDone} />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
          </main>

          <ContactSection onOpenAdmin={openAdmin} />

          {/* Cloud Admin Studio (Supabase Auth + Postgres + Storage) */}
          <AdminPanel isOpen={adminOpen} onClose={closeAdmin} />
        </div>
      </MotionConfig>
    </PortfolioProvider>
  )
}
