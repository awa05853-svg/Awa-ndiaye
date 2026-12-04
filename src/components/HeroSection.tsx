import { useEffect, useRef, useState } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { usePortfolio } from "../context/PortfolioContext"
import { EDITORIAL_EASE, Magnetic, RevealLine } from "./MotionPrimitives"

interface HeroSectionProps {
  ready: boolean
}

export default function HeroSection({ ready }: HeroSectionProps) {
  const { data } = usePortfolio()
  const PROFILE = data.profile
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()
  const [dakarTime, setDakarTime] = useState("")

  // Subtle scroll-linked parallax for portrait & architectural layer
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 72])
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.07])
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, 90])

  useEffect(() => {
    const formatTime = () => {
      try {
        return new Intl.DateTimeFormat("fr-FR", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date())
      } catch {
        return ""
      }
    }
    setDakarTime(formatTime())
    const timer = setInterval(() => setDakarTime(formatTime()), 30000)
    return () => clearInterval(timer)
  }, [])

  const scrollToProjects = () => {
    document.getElementById("projets")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between bg-[#FFFFFF] text-[#171717] editorial-grid-bg pt-[78px] overflow-x-clip"
    >
      {/* Main Hero Canvas */}
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-10 pt-8 sm:pt-14 pb-16 sm:pb-20 flex-1 flex flex-col justify-between">
        {/* Top Editorial Metadata Strip */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -12 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, delay: 0.05, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#171717]/10 font-mono text-[11px] uppercase tracking-[0.2em]"
        >
          <div className="flex items-center gap-2.5 text-[#171717]/75">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FA8F83] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FA8F83]" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          <div className="flex items-center gap-5 text-[#171717]/55">
            <span>{PROFILE.location}</span>
            {dakarTime && (
              <>
                <span aria-hidden="true" className="text-[#FA8F83]">
                  /
                </span>
                <span className="tabular-nums">{dakarTime} GMT</span>
              </>
            )}
          </div>
        </motion.div>

        {/* Asymmetric Editorial Composition */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center my-auto py-10 sm:py-14">
          {/* Left 7 columns: Monumental Expressive Typography */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8 sm:space-y-10 z-10">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, x: -14 }}
              animate={ready ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.12, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-3"
            >
              <span className="h-[2px] w-10 bg-[#FA8F83]" aria-hidden="true" />
              <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#171717]/70">
                {PROFILE.firstName} {PROFILE.lastName} — {PROFILE.role}
              </p>
            </motion.div>

            <h1 className="text-[clamp(2.85rem,7.2vw,6.8rem)] font-extrabold tracking-[-0.045em] leading-[0.94] text-[#171717]">
              {ready && (
                <>
                  <RevealLine immediate delay={0.14}>
                    {PROFILE.heroHeadline.line1}
                  </RevealLine>
                  <RevealLine immediate delay={0.24} className="py-1">
                    <span className="font-editorial italic font-normal text-[1.12em] text-[#FA8F83] tracking-[-0.02em] pr-2">
                      {PROFILE.heroHeadline.accentWord}
                    </span>
                  </RevealLine>
                  <RevealLine immediate delay={0.34}>
                    {PROFILE.heroHeadline.line2}
                  </RevealLine>
                </>
              )}
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.44, ease: EDITORIAL_EASE }}
              className="text-[15px] sm:text-lg text-[#171717]/65 leading-[1.65] max-w-xl font-normal"
            >
              {PROFILE.heroTagline}
            </motion.p>

            {/* Primary & Secondary Magnetic Actions */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.54, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Magnetic strength={0.24}>
                <button
                  onClick={scrollToProjects}
                  data-cursor-label="PROJETS"
                  className="group relative overflow-hidden inline-flex items-center gap-3.5 px-8 py-4 rounded-full bg-[#171717] text-[#FFFFFF] text-sm font-semibold tracking-[-0.01em] transition-colors duration-500 hover:bg-[#FA8F83] hover:text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83] focus-visible:ring-offset-4"
                >
                  <span>Découvrir mes projets</span>
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#FA8F83] text-[#171717] transition-all duration-300 group-hover:bg-[#171717] group-hover:text-[#FFFFFF] group-hover:translate-x-0.5">
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.cv.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-7 py-4 rounded-full border border-[#171717]/20 text-[#171717] text-sm font-medium transition-all duration-300 hover:border-[#FA8F83] hover:text-[#FA8F83] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83] focus-visible:ring-offset-4"
                >
                  <span>{PROFILE.cv.label}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Right 5 columns: Editorial Portrait Frame with Parallax & Circular Stamp */}
          <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
            <motion.div
              style={prefersReduced ? undefined : { y: portraitY }}
              className="relative w-full max-w-[340px] sm:max-w-[390px]"
            >
              {/* Salmon architectural offset panel */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
                animate={ready ? { opacity: 1, scale: 1 } : undefined}
                transition={{ duration: 0.9, delay: 0.35, ease: EDITORIAL_EASE }}
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 sm:-bottom-5 sm:-right-5 inset-0 rounded-[28px] bg-[#FA8F83]"
              />

              {/* Hairline architectural frame */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -left-4 inset-0 rounded-[28px] border border-[#171717]/15 pointer-events-none"
              />

              {/* Portrait image with clip-path curtain reveal */}
              <motion.div
                initial={
                  prefersReduced
                    ? false
                    : { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.4 }
                }
                animate={
                  ready
                    ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
                    : undefined
                }
                transition={{ duration: 1.05, delay: 0.2, ease: EDITORIAL_EASE }}
                className="relative aspect-[4/5] w-full rounded-[28px] overflow-hidden bg-[#171717] border border-[#171717]/10 group"
              >
                <motion.img
                  src={PROFILE.portrait.src}
                  alt={PROFILE.portrait.alt}
                  style={prefersReduced ? undefined : { scale: portraitScale }}
                  className="w-full h-full object-cover object-[center_14%] transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="eager"
                />
                {/* Editorial bottom caption tag */}
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between px-4 py-2.5 rounded-full bg-[#171717]/80 backdrop-blur-md text-[#FFFFFF]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
                    {PROFILE.firstName} {PROFILE.lastName}
                  </span>
                  <span className="font-mono text-[10px] text-[#FA8F83]">
                    2026
                  </span>
                </div>
              </motion.div>

              {/* Rotating Editorial Stamp Badge */}
              <motion.div
                style={prefersReduced ? undefined : { rotate: badgeRotate }}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.7 }}
                animate={ready ? { opacity: 1, scale: 1 } : undefined}
                transition={{ duration: 0.8, delay: 0.55, ease: EDITORIAL_EASE }}
                aria-hidden="true"
                className="hidden sm:flex absolute -top-9 -left-9 w-24 h-24 rounded-full bg-[#171717] text-[#FFFFFF] items-center justify-center shadow-lg border border-[#FFFFFF]/15"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="w-20 h-20 animate-spin-slow"
                >
                  <defs>
                    <path
                      id="hero-stamp-circle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text
                    fill="#FFFFFF"
                    fontSize="8.8"
                    fontFamily="JetBrains Mono, monospace"
                    letterSpacing="2.8"
                  >
                    <textPath href="#hero-stamp-circle">
                      UX/UI • DESIGN • DIGITAL • 2026 •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute w-2.5 h-2.5 rounded-full bg-[#FA8F83]" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center justify-between pt-4 border-t border-[#171717]/10 font-mono text-[10px] uppercase tracking-[0.22em] text-[#171717]/50"
        >
          <span>01 — Introduction</span>
          <button
            onClick={() =>
              document
                .getElementById("apropos")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 hover:text-[#FA8F83] transition-colors focus-visible:outline-none focus-visible:text-[#FA8F83]"
          >
            <span>Défiler</span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
              className="text-[#FA8F83]"
            >
              ↓
            </motion.span>
          </button>
        </motion.div>
      </div>

      {/* Kinetic Editorial Marquee Strip */}
      <div
        className="w-full bg-[#171717] text-[#FFFFFF] py-4 sm:py-5 overflow-hidden border-y border-[#171717]"
        aria-hidden="true"
      >
        <div className="animate-marquee flex items-center">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center shrink-0">
              {PROFILE.marqueeItems.map((item) => (
                <div
                  key={`${loop}-${item}`}
                  className="flex items-center gap-7 sm:gap-10 px-4 sm:px-6"
                >
                  <span className="text-sm sm:text-base font-semibold tracking-[0.18em] uppercase text-[#FFFFFF]">
                    {item}
                  </span>
                  <span className="w-2 h-2 rotate-45 bg-[#FA8F83] shrink-0" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
