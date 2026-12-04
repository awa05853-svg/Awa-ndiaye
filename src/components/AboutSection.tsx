import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Sparkles, X } from "lucide-react"
import { usePortfolio } from "../context/PortfolioContext"
import {
  EDITORIAL_EASE,
  Magnetic,
  RevealBlock,
  RevealLine,
  SectionIndex,
} from "./MotionPrimitives"

export default function AboutSection() {
  const { data } = usePortfolio()
  const ABOUT = data.about
  const PROFILE = data.profile
  const [posterOpen, setPosterOpen] = useState(false)

  useEffect(() => {
    if (!posterOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPosterOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [posterOpen])

  return (
    <section
      id="apropos"
      className="relative py-24 sm:py-36 bg-[#FFFFFF] text-[#171717]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
            <RevealBlock y={18}>
              <SectionIndex index={ABOUT.index} label={ABOUT.label} />
            </RevealBlock>

            <RevealBlock delay={0.1} y={20}>
              <div className="hidden lg:block space-y-4 pt-4 border-t border-[#171717]/10 max-w-[260px]">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#171717]/45">
                  Profil
                </p>
                <p className="text-sm font-medium text-[#171717]">
                  {PROFILE.firstName} {PROFILE.lastName}
                </p>
                <p className="text-xs text-[#171717]/60 leading-relaxed">
                  Sonatel Academy · Orange Digital Center
                  <br />
                  Licence Sociologie · UNCHK
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.18} y={20}>
              <Magnetic strength={0.22}>
                <a
                  href={PROFILE.cv.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#171717] pb-1.5 border-b border-[#171717]/25 hover:border-[#FA8F83] hover:text-[#FA8F83] transition-colors"
                >
                  <span>Curriculum Vitae (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
            </RevealBlock>
          </div>

          {/* Right Asymmetric Editorial Column */}
          <div className="lg:col-span-8 space-y-14 sm:space-y-20">
            {/* Oversized Editorial Manifesto */}
            <div className="space-y-8">
              <h2 className="text-[clamp(2.2rem,5vw,4.4rem)] font-bold tracking-[-0.04em] leading-[1.02] text-[#171717]">
                <RevealLine>{ABOUT.manifestoLead}</RevealLine>
                <RevealLine delay={0.1}>
                  <span className="font-editorial italic font-normal text-[#FA8F83] text-[1.12em] pr-2">
                    {ABOUT.manifestoAccent}
                  </span>
                </RevealLine>
                <RevealLine delay={0.2}>{ABOUT.manifestoEnd}</RevealLine>
              </h2>

              <div className="grid sm:grid-cols-2 gap-6 sm:gap-10 pt-2">
                {ABOUT.paragraphs.map((text, idx) => (
                  <RevealBlock key={idx} delay={0.15 + idx * 0.1} y={22}>
                    <p className="text-[15px] sm:text-base text-[#171717]/70 leading-[1.75]">
                      {text}
                    </p>
                  </RevealBlock>
                ))}
              </div>
            </div>

            {/* 3 Minimalist Editorial Pillars */}
            <div className="grid sm:grid-cols-3 border-t border-[#171717]/15">
              {ABOUT.pillars.map((pillar, idx) => (
                <RevealBlock key={pillar.num} delay={0.1 * idx} y={24}>
                  <div className="group relative py-7 sm:py-9 sm:pr-8 sm:border-r last:border-r-0 border-b sm:border-b-0 border-[#171717]/10">
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 h-[2px] w-0 bg-[#FA8F83] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
                    />
                    <span className="font-mono text-[11px] text-[#FA8F83] block mb-4">
                      {pillar.num}
                    </span>
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-[#171717] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#171717]/60 leading-relaxed">
                      {pillar.caption}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>

            {/* Distinction Card — Digital Nisa (Strictly in #171717, #FFFFFF, #FA8F83) */}
            <RevealBlock delay={0.12} y={30}>
              <div className="relative rounded-[28px] bg-[#171717] text-[#FFFFFF] p-6 sm:p-10 overflow-hidden">
                {/* Subtle architectural corner mark */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 w-36 h-36 border-l border-b border-[#FA8F83]/25 rounded-bl-[28px] pointer-events-none"
                />

                <div className="relative z-10 grid md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-8 space-y-5">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FA8F83]/40 text-[#FA8F83] font-mono text-[10px] uppercase tracking-[0.2em]">
                      <Sparkles className="w-3 h-3" aria-hidden="true" />
                      <span>{ABOUT.distinction.eyebrow}</span>
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em]">
                        {ABOUT.distinction.title}
                      </h3>
                      <p className="text-xs font-mono text-[#FFFFFF]/55 mt-1">
                        {ABOUT.distinction.org}
                      </p>
                    </div>

                    <blockquote className="font-editorial italic text-xl sm:text-2xl text-[#FFFFFF]/90 leading-[1.45]">
                      {ABOUT.distinction.quote}
                    </blockquote>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {ABOUT.distinction.values.map((val) => (
                        <span
                          key={val}
                          className="px-3 py-1 rounded-full bg-[#FFFFFF]/8 text-[11px] font-mono text-[#FFFFFF]/80 border border-[#FFFFFF]/10"
                        >
                          {val}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Poster Thumbnail */}
                  <div className="md:col-span-4 flex md:justify-end">
                    <button
                      onClick={() => setPosterOpen(true)}
                      data-cursor-label="VOIR"
                      className="group relative w-full max-w-[210px] aspect-[3/4] rounded-2xl overflow-hidden border border-[#FFFFFF]/15 hover:border-[#FA8F83] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83]"
                      aria-label="Agrandir l'affiche officielle Hackeuse de la semaine"
                    >
                      <img
                        src={ABOUT.distinction.posterSrc}
                        alt={ABOUT.distinction.posterAlt}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                      <span className="absolute inset-x-3 bottom-3 py-1.5 px-3 rounded-full bg-[#171717]/85 backdrop-blur-sm text-[10px] font-mono uppercase tracking-[0.16em] text-[#FFFFFF] group-hover:bg-[#FA8F83] group-hover:text-[#171717] transition-colors">
                        Voir l&apos;affiche ↗
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>

      {/* Lightbox for Distinction Poster */}
      <AnimatePresence>
        {posterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setPosterOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Affiche officielle Digital Nisa"
            className="fixed inset-0 z-[80] bg-[#171717]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              onClick={() => setPosterOpen(false)}
              className="absolute top-6 right-6 p-3 rounded-full bg-[#FFFFFF]/10 text-[#FFFFFF] hover:bg-[#FA8F83] hover:text-[#171717] transition-colors"
              aria-label="Fermer l'aperçu"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              src={ABOUT.distinction.posterSrc}
              alt={ABOUT.distinction.posterAlt}
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[88vh] object-contain rounded-2xl border border-[#FFFFFF]/15"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
