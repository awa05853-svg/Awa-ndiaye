import { useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion"
import { ArrowUpRight, Download, FileText } from "lucide-react"
import { usePortfolio } from "../context/PortfolioContext"
import {
  EDITORIAL_EASE,
  Magnetic,
  RevealBlock,
  RevealLine,
  SectionIndex,
} from "./MotionPrimitives"

type FilterType = "all" | "formation" | "experience"

export default function ExperienceSection() {
  const { data } = usePortfolio()
  const EXPERIENCES = data.experiences
  const PROFILE = data.profile
  const [filter, setFilter] = useState<FilterType>("all")
  const timelineRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  const filtered = EXPERIENCES.filter(
    (item) => filter === "all" || item.type === filter
  )

  const filters: { id: FilterType; label: string }[] = [
    { id: "all", label: "Tout le parcours" },
    { id: "formation", label: "Formation" },
    { id: "experience", label: "Expérience" },
  ]

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-36 bg-[#FFFFFF] text-[#171717] border-t border-[#171717]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        {/* Header + Filter Switcher */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-7 space-y-6">
            <RevealBlock y={18}>
              <SectionIndex index="04" label="Expérience & Formation" />
            </RevealBlock>
            <h2 className="text-[clamp(2.2rem,5vw,4.4rem)] font-bold tracking-[-0.04em] leading-[1.0]">
              <RevealLine>Un parcours construit</RevealLine>
              <RevealLine delay={0.1}>
                entre{" "}
                <span className="font-editorial italic font-normal text-[#FA8F83] text-[1.12em]">
                  terrain
                </span>{" "}
                &amp; digital.
              </RevealLine>
            </h2>
          </div>

          {/* Animated Sliding Pill Filter */}
          <RevealBlock
            delay={0.15}
            className="lg:col-span-5 flex lg:justify-end"
          >
            <div
              className="inline-flex p-1.5 rounded-full border border-[#171717]/15 bg-[#FFFFFF]"
              role="tablist"
              aria-label="Filtrer le parcours"
            >
              {filters.map((f) => {
                const active = filter === f.id
                return (
                  <button
                    key={f.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={`relative px-4 sm:px-5 py-2 text-xs font-medium rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83] ${
                      active
                        ? "text-[#FFFFFF]"
                        : "text-[#171717]/60 hover:text-[#171717]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="experience-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#171717]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                )
              })}
            </div>
          </RevealBlock>
        </div>

        {/* Scroll-linked Editorial Timeline */}
        <div ref={timelineRef} className="relative pl-6 sm:pl-12">
          {/* Base hairline */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-px bg-[#171717]/12"
          />
          {/* Animated Salmon progress hairline */}
          <motion.div
            aria-hidden="true"
            style={prefersReduced ? undefined : { scaleY: lineScaleY }}
            className="absolute left-0 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-[#FA8F83] origin-top"
          />

          <AnimatePresence mode="popLayout">
            <div className="divide-y divide-[#171717]/10">
              {filtered.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group relative py-9 sm:py-12 grid lg:grid-cols-12 gap-6 lg:gap-8 items-start"
                >
                  {/* Timeline node dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[53px] top-11 w-2.5 h-2.5 rounded-full bg-[#FFFFFF] border-2 border-[#171717] transition-all duration-300 group-hover:border-[#FA8F83] group-hover:bg-[#FA8F83] group-hover:scale-125"
                  />

                  {/* Left Period & Type */}
                  <div className="lg:col-span-3 space-y-2">
                    <p className="font-mono text-sm sm:text-base font-medium text-[#171717]">
                      {item.period}
                    </p>
                    <span className="inline-block px-3 py-0.5 rounded-full border border-[#FA8F83]/50 font-mono text-[10px] uppercase tracking-[0.18em] text-[#171717]">
                      {item.type === "formation" ? "Formation" : "Expérience"}
                    </span>
                  </div>

                  {/* Center Title & Summary */}
                  <div className="lg:col-span-5 space-y-2.5">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[#171717] group-hover:text-[#FA8F83] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-[#171717]/80">
                      {item.organization}
                    </p>
                    <p className="text-sm text-[#171717]/60 leading-relaxed pt-1">
                      {item.summary}
                    </p>
                  </div>

                  {/* Right Tags */}
                  <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-[#171717]/[0.04] border border-[#171717]/8 text-xs text-[#171717]/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </AnimatePresence>
        </div>

        {/* Minimalist Architectural CV Banner */}
        <RevealBlock delay={0.12} y={24} className="mt-16 sm:mt-20">
          <div className="rounded-[28px] bg-[#171717] text-[#FFFFFF] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex items-start sm:items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-[#FA8F83] text-[#171717] flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FA8F83]">
                  Document complet
                </p>
                <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] mt-0.5">
                  Curriculum Vitae — {PROFILE.firstName} {PROFILE.lastName}
                </h3>
                <p className="text-xs sm:text-sm text-[#FFFFFF]/60 mt-1">
                  Format PDF prêt à consulter ou télécharger.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.cv.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FA8F83] text-[#171717] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#FFFFFF] transition-colors"
                >
                  <span>Consulter</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.cv.href}
                  download={PROFILE.cv.fileName}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#FFFFFF]/20 text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#FA8F83] hover:text-[#FA8F83] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Télécharger</span>
                </a>
              </Magnetic>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  )
}
