import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { SkillGroup } from "../data/portfolio"
import { usePortfolio } from "../context/PortfolioContext"
import {
  EDITORIAL_EASE,
  RevealBlock,
  RevealLine,
  SectionIndex,
} from "./MotionPrimitives"

function SkillGraphic({ motif }: { motif: SkillGroup["motif"] }) {
  return (
    <motion.div
      key={motif}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      className="w-full h-44 sm:h-52 flex items-center justify-center"
      aria-hidden="true"
    >
      {motif === "grid" && (
        <svg viewBox="0 0 260 160" className="w-full h-full max-w-[260px]">
          <rect
            x="24"
            y="18"
            width="92"
            height="58"
            rx="10"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.25"
            strokeWidth="1.2"
          />
          <motion.rect
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            x="130"
            y="18"
            width="106"
            height="124"
            rx="12"
            fill="none"
            stroke="#FA8F83"
            strokeWidth="1.5"
          />
          <rect
            x="24"
            y="88"
            width="92"
            height="54"
            rx="10"
            fill="#FA8F83"
            fillOpacity="0.16"
          />
          <circle cx="52" cy="115" r="10" fill="#FA8F83" />
          <line
            x1="150"
            y1="48"
            x2="216"
            y2="48"
            stroke="#FFFFFF"
            strokeOpacity="0.6"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="150"
            y1="68"
            x2="196"
            y2="68"
            stroke="#FFFFFF"
            strokeOpacity="0.3"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect
            x="150"
            y="92"
            width="66"
            height="28"
            rx="14"
            fill="#FA8F83"
          />
        </svg>
      )}

      {motif === "layers" && (
        <svg viewBox="0 0 260 160" className="w-full h-full max-w-[260px]">
          <motion.rect
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            x="44"
            y="24"
            width="112"
            height="112"
            rx="22"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.25"
            strokeWidth="1.2"
          />
          <motion.rect
            initial={{ x: -12, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            x="78"
            y="36"
            width="112"
            height="100"
            rx="22"
            fill="#FA8F83"
            fillOpacity="0.14"
            stroke="#FA8F83"
            strokeWidth="1.5"
          />
          <motion.circle
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            cx="176"
            cy="58"
            r="26"
            fill="#FA8F83"
          />
          <circle cx="176" cy="58" r="8" fill="#171717" />
        </svg>
      )}

      {motif === "orbit" && (
        <svg viewBox="0 0 260 160" className="w-full h-full max-w-[260px]">
          <circle
            cx="130"
            cy="80"
            r="60"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.18"
            strokeDasharray="4 5"
          />
          <circle
            cx="130"
            cy="80"
            r="38"
            fill="none"
            stroke="#FA8F83"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <circle cx="130" cy="80" r="10" fill="#FA8F83" />
          <circle cx="190" cy="80" r="6" fill="#FFFFFF" />
          <circle cx="96" cy="30" r="5" fill="#FA8F83" />
          <circle cx="98" cy="128" r="5" fill="#FFFFFF" fillOpacity="0.6" />
        </svg>
      )}

      {motif === "nodes" && (
        <svg viewBox="0 0 260 160" className="w-full h-full max-w-[260px]">
          <line
            x1="50"
            y1="110"
            x2="130"
            y2="46"
            stroke="#FFFFFF"
            strokeOpacity="0.25"
            strokeWidth="1.4"
          />
          <line
            x1="130"
            y1="46"
            x2="210"
            y2="98"
            stroke="#FA8F83"
            strokeWidth="1.6"
          />
          <line
            x1="50"
            y1="110"
            x2="210"
            y2="98"
            stroke="#FFFFFF"
            strokeOpacity="0.18"
            strokeDasharray="3 4"
          />
          <circle cx="50" cy="110" r="14" fill="#FFFFFF" fillOpacity="0.1" stroke="#FFFFFF" strokeOpacity="0.5" />
          <circle cx="130" cy="46" r="18" fill="#FA8F83" />
          <circle cx="210" cy="98" r="14" fill="#171717" stroke="#FA8F83" strokeWidth="2" />
          <circle cx="130" cy="46" r="5" fill="#171717" />
        </svg>
      )}
    </motion.div>
  )
}

export default function SkillsSection() {
  const { data } = usePortfolio()
  const SKILLS = data.skills
  const [activeIndex, setActiveIndex] = useState(0)
  const safeIndex = Math.min(activeIndex, Math.max(0, SKILLS.length - 1))
  const activeSkill = SKILLS[safeIndex] || SKILLS[0]

  return (
    <section
      id="competences"
      className="relative py-24 sm:py-36 bg-[#171717] text-[#FFFFFF] editorial-grid-dark overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        {/* Top Asymmetric Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-24">
          <div className="lg:col-span-7 space-y-6">
            <RevealBlock y={18}>
              <SectionIndex index="02" label="Compétences" dark />
            </RevealBlock>
            <h2 className="text-[clamp(2.2rem,5.2vw,4.5rem)] font-bold tracking-[-0.04em] leading-[1.0]">
              <RevealLine>Un savoir-faire</RevealLine>
              <RevealLine delay={0.1}>
                <span className="font-editorial italic font-normal text-[#FA8F83] text-[1.12em] pr-2">
                  hybride
                </span>
                au service du sens.
              </RevealLine>
            </h2>
          </div>

          <RevealBlock delay={0.15} className="lg:col-span-5 lg:pb-2">
            <p className="text-sm sm:text-base text-[#FFFFFF]/60 leading-relaxed max-w-md lg:ml-auto">
              De l&apos;observation terrain jusqu&apos;à la direction visuelle :
              quatre piliers complémentaires pour structurer et sublimer vos projets
              numériques.
            </p>
          </RevealBlock>
        </div>

        {/* Interactive Graphic Composition */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Oversized Interactive Editorial Rows */}
          <div className="lg:col-span-7 border-t border-[#FFFFFF]/12">
            {SKILLS.map((skill, idx) => {
              const isActive = idx === safeIndex
              return (
                <div
                  key={skill.index}
                  className="border-b border-[#FFFFFF]/12"
                >
                  <button
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="group relative w-full py-7 sm:py-9 text-left flex items-center justify-between gap-6 focus-visible:outline-none"
                  >
                    {/* Active left salmon bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 bottom-0 w-[3px] bg-[#FA8F83] transition-transform duration-300 origin-top ${
                        isActive ? "scale-y-100" : "scale-y-0"
                      }`}
                    />

                    <div
                      className={`flex items-baseline gap-5 sm:gap-8 transition-transform duration-300 ${
                        isActive ? "translate-x-4" : "group-hover:translate-x-2"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs tracking-[0.2em] transition-colors ${
                          isActive ? "text-[#FA8F83]" : "text-[#FFFFFF]/35"
                        }`}
                      >
                        {skill.index}
                      </span>
                      <div>
                        <h3
                          className={`text-2xl sm:text-4xl font-bold tracking-[-0.03em] transition-colors ${
                            isActive
                              ? "text-[#FFFFFF]"
                              : "text-[#FFFFFF]/50 group-hover:text-[#FFFFFF]/85"
                          }`}
                        >
                          {skill.title}
                        </h3>
                        <p
                          className={`text-xs sm:text-sm mt-1.5 transition-colors ${
                            isActive ? "text-[#FA8F83]" : "text-[#FFFFFF]/35"
                          }`}
                        >
                          {skill.headline}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300 shrink-0 ${
                        isActive
                          ? "border-[#FA8F83] bg-[#FA8F83] text-[#171717] rotate-45"
                          : "border-[#FFFFFF]/15 text-[#FFFFFF]/45 group-hover:border-[#FFFFFF]/40"
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Mobile inline details */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                        className="lg:hidden overflow-hidden"
                      >
                        <div className="pb-7 pl-4 space-y-4">
                          <p className="text-sm text-[#FFFFFF]/70 leading-relaxed">
                            {skill.summary}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {skill.items.map((item) => (
                              <span
                                key={item}
                                className="px-3 py-1.5 rounded-full bg-[#FFFFFF]/8 border border-[#FFFFFF]/12 text-xs text-[#FFFFFF]/85"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Right: Sticky Editorial Graphic Panel (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-[28px] border border-[#FFFFFF]/12 bg-[#FFFFFF]/[0.03] p-8 xl:p-10 space-y-8">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#FFFFFF]/45">
                <span>Discipline active</span>
                <span className="text-[#FA8F83]">
                  {activeSkill.index} / 0{SKILLS.length}
                </span>
              </div>

              {/* Animated geometric vector art */}
              <div className="rounded-2xl bg-[#171717] border border-[#FFFFFF]/10 p-4">
                <AnimatePresence mode="wait">
                  <SkillGraphic motif={activeSkill.motif} />
                </AnimatePresence>
              </div>

              {/* Active skill editorial details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="space-y-5"
                >
                  <p className="text-[15px] text-[#FFFFFF]/75 leading-relaxed">
                    {activeSkill.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeSkill.items.map((item) => (
                      <span
                        key={item}
                        className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF]/6 border border-[#FFFFFF]/15 text-xs font-medium text-[#FFFFFF]/90 hover:border-[#FA8F83] hover:text-[#FA8F83] transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
