import { useRef, useState } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight, Plus } from "lucide-react"
import { PortfolioProject } from "../data/portfolio"
import { usePortfolio } from "../context/PortfolioContext"
import {
  EDITORIAL_EASE,
  RevealBlock,
  RevealLine,
  SectionIndex,
} from "./MotionPrimitives"
import ProjectModal from "./ProjectModal"

/** Bespoke museum-grade typographic & wireframe poster for UX-only projects (strictly #171717 / #FA8F83 / #FFFFFF) */
function UxBlueprintCover({ project }: { project: PortfolioProject }) {
  return (
    <div className="relative w-full h-full bg-[#171717] text-[#FFFFFF] editorial-grid-dark p-7 sm:p-10 flex flex-col justify-between overflow-hidden">
      {/* Subtle geometric wireframe rings */}
      <svg
        viewBox="0 0 360 360"
        aria-hidden="true"
        className="absolute -right-14 -top-14 w-72 h-72 opacity-80 transition-transform duration-700 ease-out group-hover:rotate-12 group-hover:scale-105"
      >
        <circle
          cx="180"
          cy="180"
          r="130"
          fill="none"
          stroke="#FA8F83"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeDasharray="5 6"
        />
        <circle
          cx="180"
          cy="180"
          r="86"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <circle cx="180" cy="180" r="24" fill="#FA8F83" />
        <line
          x1="40"
          y1="180"
          x2="320"
          y2="180"
          stroke="#FFFFFF"
          strokeOpacity="0.14"
        />
        <line
          x1="180"
          y1="40"
          x2="180"
          y2="320"
          stroke="#FFFFFF"
          strokeOpacity="0.14"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
        <span className="px-3 py-1 rounded-full border border-[#FA8F83]/50 text-[#FA8F83]">
          Case Study UX
        </span>
        <span className="text-[#FFFFFF]/45">{project.year}</span>
      </div>

      <div className="relative z-10 my-auto py-8">
        <span className="font-editorial italic text-7xl sm:text-8xl leading-none text-[#FA8F83] block">
          26
        </span>
        <p className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#FFFFFF] mt-2">
          Dakar Youth
          <br />
          Olympic Flow
        </p>
      </div>

      {/* Mini schematic flow strip */}
      <div className="relative z-10 grid grid-cols-4 gap-2 pt-4 border-t border-[#FFFFFF]/12 font-mono text-[9px] uppercase tracking-[0.15em] text-[#FFFFFF]/65">
        <span>01 Research</span>
        <span>02 Persona</span>
        <span>03 Flows</span>
        <span className="text-[#FA8F83]">04 Figma</span>
      </div>
    </div>
  )
}

interface EditorialProjectCardProps {
  project: PortfolioProject
  featured?: boolean
  onOpen: (project: PortfolioProject) => void
}

function EditorialProjectCard({
  project,
  featured = false,
  onOpen,
}: EditorialProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"])

  return (
    <motion.article
      ref={cardRef}
      initial={prefersReduced ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
      className="group"
    >
      <button
        onClick={() => onOpen(project)}
        data-cursor-label="EXPLORER"
        className={`w-full text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA8F83] focus-visible:ring-offset-4 rounded-[28px] ${
          featured ? "grid lg:grid-cols-12 gap-8 lg:gap-10 items-center" : "space-y-6"
        }`}
      >
        {/* Visual Frame */}
        <div
          className={`relative overflow-hidden rounded-[28px] border border-[#171717]/10 bg-[#171717]/[0.03] ${
            featured
              ? "lg:col-span-7 aspect-[16/11]"
              : project.layout === "tall"
                ? "aspect-[4/3] sm:aspect-[16/11]"
                : "aspect-[4/4]"
          }`}
        >
          {project.coverImage ? (
            <motion.img
              style={prefersReduced ? undefined : { y: imgY, scale: 1.08 }}
              src={project.coverImage}
              alt={project.coverAlt}
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.13]"
              loading="lazy"
            />
          ) : (
            <UxBlueprintCover project={project} />
          )}

          {/* Subtle salmon corner index badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF]/92 backdrop-blur-sm text-[#171717] font-mono text-[11px] font-medium">
            <span className="text-[#FA8F83]">{project.index}</span>
            <span aria-hidden="true" className="text-[#171717]/25">
              ·
            </span>
            <span>{project.category}</span>
          </div>

          {/* Hover reveal overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#171717]/0 group-hover:bg-[#171717]/15 transition-colors duration-500 pointer-events-none"
          />
        </div>

        {/* Editorial Caption & Short Description */}
        <div
          className={`${featured ? "lg:col-span-5 space-y-6 lg:pl-2" : "space-y-4"}`}
        >
          <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#171717]/50">
            <span>{project.role}</span>
            <span>{project.year}</span>
          </div>

          <div className="space-y-1.5">
            <h3
              className={`font-extrabold tracking-[-0.035em] text-[#171717] transition-colors duration-300 group-hover:text-[#FA8F83] ${
                featured ? "text-3xl sm:text-5xl" : "text-2xl sm:text-4xl"
              }`}
            >
              {project.title}
            </h3>
            <p className="font-editorial italic text-xl sm:text-2xl text-[#171717]/60">
              {project.subtitle}
            </p>
          </div>

          <p className="text-sm sm:text-[15px] text-[#171717]/65 leading-relaxed max-w-md">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full border border-[#171717]/12 text-[11px] font-mono text-[#171717]/65"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-2 inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#171717] group-hover:text-[#FA8F83] transition-colors">
            <span>Découvrir le projet</span>
            <span className="flex items-center justify-center w-8 h-8 rounded-full border border-[#171717]/15 group-hover:border-[#FA8F83] group-hover:bg-[#FA8F83] group-hover:text-[#171717] transition-all duration-300">
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  )
}

export default function ProjectsSection() {
  const { data } = usePortfolio()
  const PROJECTS = data.projects
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  )

  const realProjects = PROJECTS.filter((p) => !p.isPlaceholder)
  const featuredProject = realProjects[0]
  const secondaryProjects = realProjects.slice(1)
  const placeholderSlot = PROJECTS.find((p) => p.isPlaceholder)

  return (
    <section
      id="projets"
      className="relative py-24 sm:py-36 bg-[#FFFFFF] text-[#171717]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        {/* Editorial Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-24">
          <div className="lg:col-span-8 space-y-6">
            <RevealBlock y={18}>
              <SectionIndex index="03" label="Projets sélectionnés" />
            </RevealBlock>
            <h2 className="text-[clamp(2.3rem,5.4vw,4.8rem)] font-bold tracking-[-0.045em] leading-[0.98]">
              <RevealLine>Réalisations</RevealLine>
              <RevealLine delay={0.1}>
                <span className="font-editorial italic font-normal text-[#FA8F83] text-[1.12em] pr-2">
                  choisies
                </span>
                &amp; études de cas.
              </RevealLine>
            </h2>
          </div>

          <RevealBlock delay={0.15} className="lg:col-span-4 lg:pb-2">
            <p className="text-sm sm:text-base text-[#171717]/60 leading-relaxed max-w-sm lg:ml-auto">
              Chaque projet explore l&apos;équilibre entre clarté fonctionnelle,
              identité forte et impact humain.
            </p>
          </RevealBlock>
        </div>

        {/* Asymmetric Editorial Gallery */}
        <div className="space-y-20 sm:space-y-28">
          {/* Featured Project 01 — Full-width split showcase */}
          {featuredProject && (
            <div className="pb-16 sm:pb-24 border-b border-[#171717]/10">
              <EditorialProjectCard
                project={featuredProject}
                featured
                onOpen={setActiveProject}
              />
            </div>
          )}

          {/* Secondary Projects — Staggered Asymmetric Grid (scales cleanly for 2, 3, 4+ projects) */}
          {secondaryProjects.length > 0 && (
            <div className="grid lg:grid-cols-12 gap-14 lg:gap-12 items-start">
              {secondaryProjects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className={
                    idx % 2 === 0
                      ? "lg:col-span-7"
                      : "lg:col-span-5 lg:mt-24"
                  }
                >
                  <EditorialProjectCard
                    project={proj}
                    onOpen={setActiveProject}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Intentional Editable Placeholder Slot (Zero fictional content) */}
          {placeholderSlot && (
            <RevealBlock delay={0.1} y={24}>
              <div className="rounded-[28px] border border-dashed border-[#171717]/20 hover:border-[#FA8F83] transition-colors p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FA8F83]">
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {placeholderSlot.index} — {placeholderSlot.category}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#171717]">
                    {placeholderSlot.title}{" "}
                    <span className="font-editorial italic font-normal text-[#171717]/45">
                      — [À compléter]
                    </span>
                  </h3>
                  <p className="text-sm text-[#171717]/60 leading-relaxed">
                    {placeholderSlot.shortDescription}
                  </p>
                </div>

                <div className="shrink-0">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717]/[0.04] border border-[#171717]/10 font-mono text-[11px] text-[#171717]/65">
                    src/data/portfolio.ts
                  </span>
                </div>
              </div>
            </RevealBlock>
          )}
        </div>
      </div>

      {/* Full-Screen Sliding Case Study Sheet */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  )
}
