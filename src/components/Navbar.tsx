import { useEffect, useState } from "react"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { usePortfolio } from "../context/PortfolioContext"
import { CURTAIN_EASE, EDITORIAL_EASE, Magnetic, TextRoll } from "./MotionPrimitives"

const NAV_ITEMS = [
  { id: "hero", num: "01", label: "Accueil" },
  { id: "apropos", num: "02", label: "À propos" },
  { id: "competences", num: "03", label: "Compétences" },
  { id: "projets", num: "04", label: "Projets" },
  { id: "experience", num: "05", label: "Expérience" },
  { id: "contact", num: "06", label: "Contact" },
]

export default function Navbar() {
  const { data } = usePortfolio()
  const PROFILE = data.profile
  const CONTACT = data.contact
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState("hero")

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Active section spy
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: "-40% 0px -45% 0px" }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  // Lock body scroll when full-screen menu is open
  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [menuOpen])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled && !menuOpen
            ? "bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#171717]/10"
            : "bg-transparent"
        }`}
      >
        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] w-full bg-[#FA8F83] origin-left"
          aria-hidden="true"
        />

        <nav
          className="max-w-[1440px] mx-auto px-5 sm:px-10 h-[76px] flex items-center justify-between"
          aria-label="Navigation principale"
        >
          {/* Brand Monogram */}
          <Magnetic strength={0.2}>
            <button
              onClick={() => scrollTo("hero")}
              className={`group inline-flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83] rounded-sm transition-colors ${
                menuOpen ? "text-[#FFFFFF]" : "text-[#171717]"
              }`}
              aria-label={`${PROFILE.firstName} ${PROFILE.lastName} — Retour à l'accueil`}
            >
              <span className="text-lg sm:text-xl font-extrabold tracking-[-0.04em]">
                {PROFILE.monogram}
                <span className="text-[#FA8F83]">.</span>
              </span>
              <span
                className={`hidden xl:inline-block font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  menuOpen ? "text-[#FFFFFF]/45" : "text-[#171717]/45"
                }`}
              >
                / Portfolio 26
              </span>
            </button>
          </Magnetic>

          {/* Desktop horizontal editorial links */}
          <ul
            className={`hidden lg:flex items-center gap-8 transition-opacity duration-300 ${
              menuOpen ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
            role="list"
          >
            {NAV_ITEMS.filter((i) => i.id !== "hero").map((item) => {
              const active = activeId === item.id
              return (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className={`group relative py-1 text-[13px] font-medium tracking-[-0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83] rounded-sm ${
                      active ? "text-[#171717]" : "text-[#171717]/65 hover:text-[#171717]"
                    }`}
                  >
                    <TextRoll label={item.label} />
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-[#FA8F83] transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Right controls: CV + Contact + Editorial Menu toggle */}
          <div className="flex items-center gap-3 sm:gap-4">
            {!menuOpen && (
              <>
                <a
                  href={PROFILE.cv.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 text-[12px] font-mono uppercase tracking-[0.16em] text-[#171717]/70 hover:text-[#FA8F83] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83] rounded-sm px-2 py-1"
                >
                  CV
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <Magnetic strength={0.25} className="hidden md:inline-block">
                  <button
                    onClick={() => scrollTo("contact")}
                    className="group relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171717] text-[#FFFFFF] text-[12px] font-medium tracking-[0.02em] transition-colors duration-300 hover:bg-[#FA8F83] hover:text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83] focus-visible:ring-offset-2"
                  >
                    <span>Discutons</span>
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#FA8F83] group-hover:bg-[#171717] transition-colors"
                      aria-hidden="true"
                    />
                  </button>
                </Magnetic>
              </>
            )}

            {/* Menu trigger (always available on mobile, also opens full editorial overlay) */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="editorial-nav-overlay"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              className={`group inline-flex items-center gap-3 px-4 py-2 rounded-full border text-[11px] font-mono uppercase tracking-[0.2em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83] ${
                menuOpen
                  ? "border-[#FFFFFF]/25 text-[#FFFFFF] hover:border-[#FA8F83] hover:text-[#FA8F83]"
                  : "border-[#171717]/15 text-[#171717] hover:border-[#FA8F83]"
              }`}
            >
              <span>{menuOpen ? "Fermer" : "Menu"}</span>
              <span className="relative w-4 h-2.5 flex flex-col justify-between">
                <span
                  className={`block h-[1.5px] w-full transition-transform duration-300 origin-center ${
                    menuOpen
                      ? "bg-[#FA8F83] translate-y-[4px] rotate-45"
                      : "bg-[#171717]"
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full transition-transform duration-300 origin-center ${
                    menuOpen
                      ? "bg-[#FA8F83] -translate-y-[4px] -rotate-45"
                      : "bg-[#171717] group-hover:bg-[#FA8F83]"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen Avant-Garde Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="editorial-nav-overlay"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: CURTAIN_EASE }}
            className="fixed inset-0 z-40 bg-[#171717] text-[#FFFFFF] editorial-grid-dark overflow-y-auto"
          >
            <div className="min-h-full max-w-[1440px] mx-auto px-6 sm:px-10 pt-28 pb-12 flex flex-col justify-between gap-12">
              <div className="grid lg:grid-cols-12 gap-10 items-end">
                {/* Giant numbered menu links */}
                <div className="lg:col-span-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#FA8F83] mb-6">
                    Navigation
                  </p>
                  <ul className="divide-y divide-[#FFFFFF]/10 border-y border-[#FFFFFF]/10">
                    {NAV_ITEMS.map((item, idx) => (
                      <li key={item.id} className="overflow-hidden">
                        <motion.button
                          initial={{ y: "100%", opacity: 0 }}
                          animate={{ y: "0%", opacity: 1 }}
                          transition={{
                            duration: 0.65,
                            delay: 0.14 + idx * 0.055,
                            ease: EDITORIAL_EASE,
                          }}
                          onClick={() => scrollTo(item.id)}
                          className="group w-full py-4 sm:py-5 flex items-baseline justify-between gap-6 text-left focus-visible:outline-none focus-visible:text-[#FA8F83]"
                        >
                          <div className="flex items-baseline gap-4 sm:gap-7">
                            <span className="font-mono text-xs text-[#FA8F83]">
                              {item.num}
                            </span>
                            <span className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-3 group-hover:text-[#FA8F83]">
                              {item.label}
                            </span>
                          </div>
                          <ArrowUpRight className="w-6 h-6 sm:w-7 sm:h-7 text-[#FFFFFF]/30 transition-all duration-300 group-hover:text-[#FA8F83] group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0" />
                        </motion.button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Editorial side panel info */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35, ease: EDITORIAL_EASE }}
                  className="lg:col-span-4 space-y-8 lg:pl-8"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFFFFF]/45 mb-2">
                      Contact direct
                    </p>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="text-lg font-medium text-[#FFFFFF] hover:text-[#FA8F83] transition-colors block"
                    >
                      {CONTACT.email}
                    </a>
                    <a
                      href={CONTACT.phoneHref}
                      className="text-sm text-[#FFFFFF]/65 hover:text-[#FA8F83] transition-colors block mt-1"
                    >
                      {CONTACT.phoneDisplay}
                    </a>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFFFFF]/45 mb-2">
                      Localisation
                    </p>
                    <p className="text-sm text-[#FFFFFF]/85">{PROFILE.location}</p>
                    <p className="text-xs text-[#FA8F83] mt-1">
                      {PROFILE.availability}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={PROFILE.cv.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FA8F83] text-[#171717] text-xs font-semibold tracking-wide hover:bg-[#FFFFFF] transition-colors"
                    >
                      Télécharger le CV
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    {CONTACT.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#FFFFFF]/20 text-xs text-[#FFFFFF]/80 hover:border-[#FA8F83] hover:text-[#FA8F83] transition-colors"
                      >
                        {s.label}
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </motion.div>
              </div>

              <div className="pt-6 border-t border-[#FFFFFF]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-[#FFFFFF]/40">
                <span>
                  {PROFILE.firstName} {PROFILE.lastName} — {PROFILE.role}
                </span>
                <span>{CONTACT.copyright}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
