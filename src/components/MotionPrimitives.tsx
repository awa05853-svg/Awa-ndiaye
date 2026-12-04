import { ReactNode, useRef } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion"

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const
export const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const

interface RevealLineProps {
  children: ReactNode
  delay?: number
  className?: string
  immediate?: boolean
}

export function RevealLine({
  children,
  delay = 0,
  className = "",
  immediate = false,
}: RevealLineProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "110%", opacity: 0.01 }}
        animate={immediate ? { y: "0%", opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.85,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  )
}

interface RevealBlockProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

export function RevealBlock({
  children,
  delay = 0,
  y = 32,
  className = "",
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.8,
        delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  )
}

interface MagneticProps {
  children: ReactNode
  strength?: number
  className?: string
}

export function Magnetic({
  children,
  strength = 0.28,
  className = "",
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 })
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    rawX.set(offsetX * strength)
    rawY.set(offsetY * strength)
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={prefersReduced ? undefined : { x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}

interface TextRollProps {
  label: string
  className?: string
}

export function TextRoll({ label, className = "" }: TextRollProps) {
  return (
    <span
      className={`relative inline-flex overflow-hidden leading-[1.2] ${className}`}
    >
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-block translate-y-full text-[#FA8F83] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
      >
        {label}
      </span>
    </span>
  )
}

interface SectionIndexProps {
  index: string
  label: string
  dark?: boolean
}

export function SectionIndex({ index, label, dark = false }: SectionIndexProps) {
  return (
    <div className="inline-flex items-center gap-3">
      <span className="font-mono text-[11px] tracking-[0.2em] text-[#FA8F83]">
        {index}
      </span>
      <span
        className={`h-px w-8 ${dark ? "bg-[#FFFFFF]/25" : "bg-[#171717]/20"}`}
        aria-hidden="true"
      />
      <span
        className={`font-mono text-[11px] uppercase tracking-[0.22em] ${
          dark ? "text-[#FFFFFF]/70" : "text-[#171717]/65"
        }`}
      >
        {label}
      </span>
    </div>
  )
}
