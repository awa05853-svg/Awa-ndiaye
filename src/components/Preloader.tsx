import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { usePortfolio } from "../context/PortfolioContext"
import { CURTAIN_EASE, EDITORIAL_EASE } from "./MotionPrimitives"

interface PreloaderProps {
  onComplete: () => void
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const { data } = usePortfolio()
  const PROFILE = data.profile
  const prefersReduced = useReducedMotion()
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(Boolean(prefersReduced))

  useEffect(() => {
    if (prefersReduced) {
      setDone(true)
      onComplete()
      return
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const start = performance.now()
    const duration = 1150
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(elapsed / duration, 1)
      // Smooth easeOutQuart progression
      const eased = 1 - Math.pow(1 - t, 3.2)
      setProgress(Math.round(eased * 100))

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setDone(true)
          document.body.style.overflow = originalOverflow
          onComplete()
        }, 220)
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      document.body.style.overflow = originalOverflow
    }
  }, [prefersReduced, onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: CURTAIN_EASE }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#171717] text-[#FFFFFF] px-6 sm:px-12 py-8 sm:py-10"
          aria-label="Chargement du portfolio"
        >
          {/* Trailing salmon ribbon at bottom edge during exit */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1.5 bg-[#FA8F83]"
          />

          {/* Top editorial metadata */}
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.24em] text-[#FFFFFF]/55">
            <span>{PROFILE.location}</span>
            <span>Portfolio · 2026</span>
          </div>

          {/* Center signature reveal */}
          <div className="max-w-4xl">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                className="font-mono text-xs uppercase tracking-[0.28em] text-[#FA8F83] mb-4"
              >
                {PROFILE.role}
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, delay: 0.1, ease: EDITORIAL_EASE }}
                className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.04em] leading-[0.94]"
              >
                {PROFILE.firstName}{" "}
                <span className="font-editorial italic font-normal text-[#FA8F83]">
                  {PROFILE.lastName}
                </span>
              </motion.h1>
            </div>
          </div>

          {/* Bottom counter & salmon bar */}
          <div className="space-y-4">
            <div className="h-px w-full bg-[#FFFFFF]/15 overflow-hidden">
              <motion.div
                className="h-full bg-[#FA8F83] origin-left"
                style={{ scaleX: progress / 100 }}
              />
            </div>
            <div className="flex items-end justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FFFFFF]/50">
                Direction Artistique &amp; UX/UI
              </span>
              <span className="font-mono text-3xl sm:text-5xl font-medium tracking-tighter tabular-nums text-[#FFFFFF]">
                {String(progress).padStart(2, "0")}
                <span className="text-[#FA8F83] text-xl sm:text-2xl ml-1">%</span>
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
