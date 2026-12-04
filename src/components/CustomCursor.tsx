import { useEffect, useState } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion"

export default function CustomCursor() {
  const prefersReduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [cursorLabel, setCursorLabel] = useState<string>("")
  const [isPointer, setIsPointer] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 42, mass: 0.2 })
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 42, mass: 0.2 })

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.45 })
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.45 })

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return
    const media = window.matchMedia("(pointer: fine)")
    const update = () => {
      const fine = media.matches
      setEnabled(fine)
      document.documentElement.classList.toggle("has-custom-cursor", fine)
    }
    update()
    media.addEventListener("change", update)
    return () => {
      media.removeEventListener("change", update)
      document.documentElement.classList.remove("has-custom-cursor")
    }
  }, [prefersReduced])

  useEffect(() => {
    if (!enabled) return

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      if (!target) return

      const labeledEl = target.closest<HTMLElement>("[data-cursor-label]")
      if (labeledEl) {
        setCursorLabel(labeledEl.dataset.cursorLabel || "")
        setIsPointer(true)
        return
      }

      setCursorLabel("")
      const interactiveEl = target.closest(
        'a, button, [role="button"], input, textarea, [data-cursor="pointer"]'
      )
      setIsPointer(Boolean(interactiveEl))
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener("mousemove", onMove, { passive: true })
    document.addEventListener("mouseleave", onLeave)
    document.addEventListener("mouseenter", onEnter)
    window.addEventListener("mousedown", onDown)
    window.addEventListener("mouseup", onUp)

    return () => {
      window.removeEventListener("mousemove", onMove)
      document.removeEventListener("mouseleave", onLeave)
      document.removeEventListener("mouseenter", onEnter)
      window.removeEventListener("mousedown", onDown)
      window.removeEventListener("mouseup", onUp)
    }
  }, [enabled, mouseX, mouseY, visible])

  if (!enabled || prefersReduced) return null

  const hasLabel = cursorLabel.length > 0

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden md:block"
    >
      {/* Trailing ring or expressive salmon pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.88 : 1,
          width: hasLabel ? 92 : isPointer ? 48 : 34,
          height: hasLabel ? 36 : isPointer ? 48 : 34,
          backgroundColor: hasLabel
            ? "#FA8F83"
            : isPointer
              ? "rgba(250, 143, 131, 0.16)"
              : "rgba(250, 143, 131, 0)",
          borderColor: hasLabel
            ? "#FA8F83"
            : isPointer
              ? "#FA8F83"
              : "rgba(250, 143, 131, 0.7)",
        }}
        transition={{
          type: "spring",
          stiffness: 360,
          damping: 28,
        }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center will-change-transform"
      >
        {hasLabel && (
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-[#171717] select-none"
          >
            {cursorLabel}
          </motion.span>
        )}
      </motion.div>

      {/* Crisp center dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !hasLabel ? 1 : 0,
          scale: pressed ? 1.4 : isPointer ? 0.6 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FA8F83] will-change-transform"
      />
    </div>
  )
}
