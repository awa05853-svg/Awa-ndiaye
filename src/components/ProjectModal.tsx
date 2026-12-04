import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Download, Maximize2, X } from "lucide-react"
import { PortfolioProject } from "../data/portfolio"
import { CURTAIN_EASE, EDITORIAL_EASE } from "./MotionPrimitives"

interface ProjectModalProps {
  project: PortfolioProject | null
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [selectedCategory, setSelectedCategory] = useState("Tous")
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(
    null
  )

  useEffect(() => {
    setSelectedCategory("Tous")
    setLightbox(null)
  }, [project?.id])

  useEffect(() => {
    if (!project) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightbox) setLightbox(null)
        else onClose()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [project, lightbox, onClose])

  const categories = project?.gallery
    ? ["Tous", ...Array.from(new Set(project.gallery.map((g) => g.category)))]
    : []

  const filteredGallery =
    project?.gallery?.filter(
      (item) =>
        selectedCategory === "Tous" || item.category === selectedCategory
    ) ?? []

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[75] bg-[#171717]/80 backdrop-blur-md flex justify-end"
        >
          {/* Sliding Editorial Case Study Sheet */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: CURTAIN_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl h-full bg-[#FFFFFF] text-[#171717] overflow-y-auto flex flex-col shadow-2xl"
          >
            {/* Sticky Editorial Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-10 py-5 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#171717]/10">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="text-[#FA8F83]">{project.index}</span>
                <span className="text-[#171717]/30">/</span>
                <span className="text-[#171717]/70">{project.category}</span>
              </div>

              <button
                onClick={onClose}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#171717]/15 text-xs font-mono uppercase tracking-[0.16em] text-[#171717] hover:border-[#FA8F83] hover:bg-[#FA8F83] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83]"
                aria-label="Fermer l'étude de cas"
              >
                <span>Fermer</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Modal Hero Content */}
            <div className="px-6 sm:px-10 py-10 sm:py-14 space-y-12 flex-1">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-[#171717]/12 text-[11px] font-mono text-[#171717]/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div>
                  <h2
                    id="project-modal-title"
                    className="text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] leading-[0.98] text-[#171717]"
                  >
                    {project.title}
                  </h2>
                  <p className="font-editorial italic text-2xl sm:text-3xl text-[#FA8F83] mt-2">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-base sm:text-lg text-[#171717]/70 leading-relaxed max-w-2xl">
                  {project.shortDescription}
                </p>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-[#171717]/10">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
                      Rôle
                    </p>
                    <p className="text-sm font-semibold text-[#171717] mt-1">
                      {project.role}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
                      Année
                    </p>
                    <p className="text-sm font-semibold text-[#171717] mt-1">
                      {project.year}
                    </p>
                  </div>
                  {project.documentPdf && (
                    <div className="col-span-2 sm:col-span-1 flex sm:justify-end items-end">
                      <a
                        href={project.documentPdf.href}
                        download={project.documentPdf.downloadName}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171717] text-[#FFFFFF] text-xs font-semibold hover:bg-[#FA8F83] hover:text-[#171717] transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{project.documentPdf.label}</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Key Highlights */}
              {project.highlights && project.highlights.length > 0 && (
                <div className="rounded-[24px] bg-[#171717] text-[#FFFFFF] p-6 sm:p-8 space-y-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FA8F83]">
                    Points clés de la réalisation
                  </p>
                  <ul className="grid sm:grid-cols-3 gap-5">
                    {project.highlights.map((hl, i) => (
                      <li
                        key={i}
                        className="text-sm text-[#FFFFFF]/80 leading-relaxed flex gap-3"
                      >
                        <span className="font-mono text-xs text-[#FA8F83] shrink-0">
                          0{i + 1}
                        </span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* UX Steps (e.g. JOJ Dakar 2026) */}
              {project.steps && project.steps.length > 0 && (
                <div className="space-y-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#171717]/50">
                    Méthodologie UX
                  </p>
                  <div className="grid sm:grid-cols-2 gap-5">
                    {project.steps.map((step) => (
                      <div
                        key={step.num}
                        className="rounded-2xl border border-[#171717]/12 p-6 hover:border-[#FA8F83] transition-colors space-y-3"
                      >
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FA8F83]/15 text-[#171717] font-mono text-xs font-semibold">
                          {step.num}
                        </span>
                        <h3 className="text-lg font-bold tracking-[-0.02em] text-[#171717]">
                          {step.title}
                        </h3>
                        <p className="text-sm text-[#171717]/65 leading-relaxed">
                          {step.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Visual Gallery */}
              {project.gallery && project.gallery.length > 0 && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#171717]/50">
                      Galerie des livrables ({filteredGallery.length})
                    </p>

                    {categories.length > 2 && (
                      <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                              selectedCategory === cat
                                ? "bg-[#171717] text-[#FFFFFF]"
                                : "border border-[#171717]/15 text-[#171717]/65 hover:border-[#FA8F83] hover:text-[#171717]"
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    {filteredGallery.map((item, idx) => (
                      <figure
                        key={item.id}
                        className={`group rounded-2xl overflow-hidden border border-[#171717]/10 flex flex-col ${
                          idx === 0 && filteredGallery.length % 2 === 1
                            ? "sm:col-span-2"
                            : ""
                        }`}
                      >
                        <button
                          onClick={() =>
                            setLightbox({ src: item.src, title: item.title })
                          }
                          data-cursor-label="ZOOM"
                          className={`relative w-full ${
                            idx === 0 && filteredGallery.length % 2 === 1
                              ? "aspect-[16/9]"
                              : "aspect-[4/3]"
                          } overflow-hidden flex items-center justify-center p-4 ${
                            item.surface === "dark"
                              ? "bg-[#171717]"
                              : "bg-[#171717]/[0.03]"
                          }`}
                          aria-label={`Agrandir ${item.title}`}
                        >
                          <img
                            src={item.src}
                            alt={item.title}
                            className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            loading="lazy"
                          />
                          <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FFFFFF]/90 text-[#171717] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                            <Maximize2 className="w-4 h-4" />
                          </span>
                        </button>
                        <figcaption className="p-5 bg-[#FFFFFF] border-t border-[#171717]/8 flex items-start justify-between gap-4">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FA8F83]">
                              {item.category}
                            </p>
                            <h4 className="text-base font-bold text-[#171717] mt-0.5">
                              {item.title}
                            </h4>
                            <p className="text-xs text-[#171717]/60 mt-1 leading-relaxed">
                              {item.caption}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#171717]/30 shrink-0 mt-1" />
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* High-Resolution Image Lightbox */}
          <AnimatePresence>
            {lightbox && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation()
                  setLightbox(null)
                }}
                className="fixed inset-0 z-[90] bg-[#171717]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-10"
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightbox(null)
                  }}
                  className="absolute top-6 right-6 p-3 rounded-full bg-[#FFFFFF]/10 text-[#FFFFFF] hover:bg-[#FA8F83] hover:text-[#171717] transition-colors"
                  aria-label="Fermer le zoom"
                >
                  <X className="w-5 h-5" />
                </button>
                <motion.img
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  src={lightbox.src}
                  alt={lightbox.title}
                  onClick={(e) => e.stopPropagation()}
                  className="max-w-full max-h-[82vh] object-contain rounded-2xl"
                />
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFFFFF]/75 mt-5">
                  {lightbox.title}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
