import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUp, ArrowUpRight, Check, Copy, Lock, Mail, MessageCircle } from "lucide-react"
import { usePortfolio } from "../context/PortfolioContext"
import {
  EDITORIAL_EASE,
  Magnetic,
  RevealBlock,
  RevealLine,
  SectionIndex,
} from "./MotionPrimitives"

interface ContactSectionProps {
  onOpenAdmin: () => void
}

export default function ContactSection({ onOpenAdmin }: ContactSectionProps) {
  const { data } = usePortfolio()
  const CONTACT = data.contact
  const PROFILE = data.profile
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${CONTACT.email}`
    }
  }

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer
      id="contact"
      className="relative bg-[#171717] text-[#FFFFFF] editorial-grid-dark overflow-x-clip"
    >
      {/* Monumental Contact Stage */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-24 sm:pt-36 pb-16 sm:pb-20">
        <div className="space-y-12 sm:space-y-16">
          <RevealBlock y={18}>
            <SectionIndex index="05" label={CONTACT.eyebrow} dark />
          </RevealBlock>

          {/* Oversized Closing Statement */}
          <div className="max-w-5xl space-y-6">
            <h2 className="text-[clamp(2.6rem,7.2vw,6.8rem)] font-extrabold tracking-[-0.045em] leading-[0.95]">
              <RevealLine>{CONTACT.headlineTop}</RevealLine>
              <RevealLine delay={0.12}>
                <span className="font-editorial italic font-normal text-[#FA8F83] text-[1.12em]">
                  {CONTACT.headlineAccent}
                </span>
              </RevealLine>
            </h2>

            <RevealBlock delay={0.2}>
              <p className="text-base sm:text-lg text-[#FFFFFF]/65 leading-relaxed max-w-xl">
                {CONTACT.subtext}
              </p>
            </RevealBlock>
          </div>

          {/* Interactive Giant Email Bar + One-click Copy */}
          <RevealBlock delay={0.22} y={24}>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 py-8 border-y border-[#FFFFFF]/12">
              <a
                href={`mailto:${CONTACT.email}`}
                data-cursor-label="ÉCRIRE"
                className="group relative inline-block text-2xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#FFFFFF] hover:text-[#FA8F83] transition-colors break-all"
              >
                <span>{CONTACT.email}</span>
                <span
                  aria-hidden="true"
                  className="block h-[2px] w-0 bg-[#FA8F83] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full mt-2"
                />
              </a>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Magnetic strength={0.22}>
                  <button
                    onClick={handleCopyEmail}
                    data-cursor-label="COPIER"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-[#FFFFFF]/20 text-xs font-mono uppercase tracking-[0.16em] text-[#FFFFFF] hover:border-[#FA8F83] hover:text-[#FA8F83] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83]"
                  >
                    <AnimatePresence mode="wait">
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className="inline-flex items-center gap-2 text-[#FA8F83]"
                        >
                          <Check className="w-4 h-4" />
                          Email copié
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className="inline-flex items-center gap-2"
                        >
                          <Copy className="w-4 h-4" />
                          Copier l&apos;email
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </Magnetic>

                <Magnetic strength={0.22}>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FA8F83] text-[#171717] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83]"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Envoyer un message</span>
                  </a>
                </Magnetic>

                <Magnetic strength={0.22}>
                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#FFFFFF]/10 text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#FFFFFF] hover:text-[#171717] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </Magnetic>
              </div>
            </div>
          </RevealBlock>

          {/* Editorial Coordinates Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-4">
            <RevealBlock delay={0.05}>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FA8F83] mb-2">
                Téléphone
              </p>
              <a
                href={CONTACT.phoneHref}
                className="text-base font-medium text-[#FFFFFF] hover:text-[#FA8F83] transition-colors"
              >
                {CONTACT.phoneDisplay}
              </a>
            </RevealBlock>

            <RevealBlock delay={0.1}>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FA8F83] mb-2">
                Localisation
              </p>
              <p className="text-base font-medium text-[#FFFFFF]">
                {CONTACT.location}
              </p>
            </RevealBlock>

            <RevealBlock delay={0.15}>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FA8F83] mb-2">
                Réseaux
              </p>
              <div className="flex flex-wrap gap-4">
                {CONTACT.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-base font-medium text-[#FFFFFF] hover:text-[#FA8F83] transition-colors"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#FFFFFF]/40 group-hover:text-[#FA8F83] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </RevealBlock>

            <RevealBlock delay={0.2}>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FA8F83] mb-2">
                Curriculum Vitae
              </p>
              <a
                href={PROFILE.cv.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-base font-medium text-[#FFFFFF] hover:text-[#FA8F83] transition-colors"
              >
                <span>Télécharger (PDF)</span>
                <ArrowUpRight className="w-4 h-4 text-[#FFFFFF]/40 group-hover:text-[#FA8F83] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </RevealBlock>
          </div>
        </div>

        {/* Minimalist Bottom Architectural Bar */}
        <div className="mt-20 pt-8 border-t border-[#FFFFFF]/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-lg font-extrabold tracking-[-0.04em]">
              {PROFILE.monogram}
              <span className="text-[#FA8F83]">.</span>
            </span>
            <span className="text-xs text-[#FFFFFF]/45">{CONTACT.copyright}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenAdmin}
              aria-label="Ouvrir l'espace administrateur"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#FFFFFF]/10 text-[11px] font-mono uppercase tracking-[0.18em] text-[#FFFFFF]/45 hover:border-[#FA8F83] hover:text-[#FA8F83] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83]"
            >
              <Lock className="w-3 h-3" aria-hidden="true" />
              <span>Admin</span>
            </button>

            <Magnetic strength={0.28}>
              <motion.button
                whileHover={{ y: -2 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                onClick={scrollTop}
                aria-label="Retour en haut de page"
                className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#FFFFFF]/15 text-[11px] font-mono uppercase tracking-[0.2em] text-[#FFFFFF]/75 hover:border-[#FA8F83] hover:text-[#FA8F83] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83]"
              >
                <span>Haut de page</span>
                <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </motion.button>
            </Magnetic>
          </div>
        </div>
      </div>
    </footer>
  )
}
