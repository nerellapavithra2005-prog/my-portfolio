import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrambleText from './ScrambleText'
import SpotlightOverlay from './SpotlightOverlay'
import { updateSpotlight } from '../utils/spotlight'
import { projects } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

// Dynamically import all project cover images
const projectImages = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
})

function getProjectSlides(id) {
  const basePattern = new RegExp(`/${id}\\.(png|jpg|jpeg|webp|svg)$`, 'i')
  const extraPattern = new RegExp(`/${id}-(\\d+)\\.(png|jpg|jpeg|webp|svg)$`, 'i')

  const baseMatch = Object.entries(projectImages).find(([path]) => basePattern.test(path))
  const extraMatches = Object.entries(projectImages)
    .map(([path, src]) => {
      const m = path.match(extraPattern)
      return m ? { order: Number(m[1]), src } : null
    })
    .filter(Boolean)
    .sort((a, b) => a.order - b.order)
    .map((item) => item.src)

  const slides = []
  if (baseMatch) slides.push(baseMatch[1])
  slides.push(...extraMatches)
  return slides
}

function ProjectRow({ project, index }) {
  const slides = getProjectSlides(project.id)
  const [activeSlide, setActiveSlide] = useState(0)
  const coverSrc = slides[activeSlide] || slides[0] || null
  const badgeNumber = String(index + 1).padStart(2, '0')
  const isReversed = index % 2 === 1

  return (
    <article
      data-project="row"
      data-cursor="hot"
      className="group py-7 md:py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
    >
      {/* Circular Glowing Media Preview with Live Cursor Highlight */}
      <div className={`lg:col-span-5 flex flex-col items-center ${isReversed ? 'lg:order-2' : ''}`}>
        <div
          data-cursor="hot"
          onMouseMove={updateSpotlight}
          className="group/img relative w-72 h-72 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] shrink-0"
        >
          {/* Outer violet glow */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none opacity-75 group-hover/img:opacity-100 group-hover/img:scale-105 transition-all duration-500"
            style={{
              background: 'radial-gradient(circle, rgba(168,85,247,0.24) 55%, transparent 78%)',
            }}
          />

          {/* Violet border ring */}
          <div
            className="absolute inset-0 rounded-full border-2 border-signal/60 pointer-events-none transition-all duration-300 group-hover/img:border-signal group-hover/img:shadow-[0_0_38px_rgba(168,85,247,0.65)]"
            style={{ boxShadow: '0 0 26px rgba(168,85,247,0.38), inset 0 0 18px rgba(168,85,247,0.08)' }}
          />

          {/* Thin inner ring */}
          <div className="absolute inset-[6px] rounded-full border border-bone/10 group-hover/img:border-signal/40 pointer-events-none z-20 transition-colors duration-300" />

          {/* Circular image frame — unified dark background across all projects */}
          <div className="absolute inset-[3px] rounded-full overflow-hidden flex items-center justify-center bg-ink">
            {coverSrc ? (
              <img
                src={coverSrc}
                alt={project.title}
                style={
                  project.lightCanvas
                    ? { filter: 'invert(0.96) hue-rotate(175deg) saturate(1.15) contrast(1.06)' }
                    : undefined
                }
                className={
                  project.lightCanvas
                    ? 'w-[84%] h-auto max-h-[84%] object-contain group-hover/img:brightness-115 transition-all duration-300 ease-out'
                    : 'w-full h-full object-cover object-center opacity-100 group-hover/img:brightness-115 transition-all duration-300 ease-out'
                }
              />
            ) : (
              <div className="w-full h-full hud-grid flex items-center justify-center font-mono text-sm tracking-widest text-dim uppercase">
                {project.id}
              </div>
            )}
            <SpotlightOverlay variant="circle" />
          </div>
        </div>

        {/* Consistent Label Beneath Each Project Visual */}
        <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-signal text-center group-hover:text-bone transition-colors duration-300">
          ◈ {project.shortLabel || project.title}
        </div>

        {/* Multi-page Switcher for Dashboards */}
        {slides.length > 1 && (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {slides.map((_, slideIdx) => {
              const label = project.slideLabels?.[slideIdx] || `Page ${slideIdx + 1}`
              const isActive = slideIdx === activeSlide
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActiveSlide(slideIdx)}
                  className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? 'bg-signal text-ink font-semibold'
                      : 'text-dim hover:text-signal border-b border-bone/15 hover:border-signal'
                  }`}
                >
                  {String(slideIdx + 1).padStart(2, '0')} · {label}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Open Editorial Details Column */}
      <div className={`lg:col-span-7 flex flex-col ${isReversed ? 'lg:order-1' : ''}`}>
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-signal mb-3">
          Project {badgeNumber} · {project.year}
        </div>

        <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-bone group-hover:text-signal transition-colors duration-300 mb-4">
          {project.title}
        </h3>

        <p className="text-sm md:text-base text-bone/75 group-hover:text-bone/95 transition-colors duration-300 leading-relaxed mb-6 max-w-2xl">
          {project.description}
        </p>

        {/* Inline Tech Stack */}
        <div
          className={`flex flex-wrap items-baseline gap-x-3 gap-y-1.5 ${
            project.liveUrl || project.codeUrl ? 'mb-6' : ''
          }`}
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal/80">
            Stack:
          </span>
          {project.tags.map((tag, idx) => (
            <span
              key={tag}
              className="font-mono text-xs text-bone/75 hover:text-signal transition-colors duration-200"
            >
              {tag}
              {idx < project.tags.length - 1 ? ' ·' : ''}
            </span>
          ))}
        </div>

        {/* Action Links (rendered only when a URL is configured) */}
        {(project.liveUrl || project.codeUrl) && (
          <div className="flex items-center gap-5 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-signal text-ink hover:bg-bone font-mono text-[11px] font-semibold uppercase tracking-[0.2em] px-4 py-2.5 transition-colors"
              >
                Live ↗
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-bone border-b border-bone/30 hover:border-signal hover:text-signal py-1 transition-colors"
              >
                Code ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return

      // Reveal each project row once as it enters the viewport
      gsap.utils.toArray('[data-project="row"]').forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 85%',
              once: true,
            },
          },
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-full border-t border-bone/10 px-5 md:px-10 py-8 md:py-10 relative"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header Row */}
        <div className="mb-6 md:mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <ScrambleText
              text="02 / Selected work"
              as="div"
              className="font-mono text-xs uppercase tracking-[0.3em] text-signal mb-3 whitespace-nowrap"
            />
            <h2 className="text-[clamp(2.2rem,4.5vw,4rem)] font-bold leading-[1.05] tracking-[-0.03em] text-bone">
              Projects
            </h2>
          </div>
          <div className="font-mono text-xs text-dim uppercase tracking-wider pb-1">
            {String(projects.length).padStart(2, '0')} featured builds
          </div>
        </div>

        {/* Open Alternating Showcase Rows */}
        <div className="divide-y divide-bone/10 border-y border-bone/10">
          {projects.map((project, idx) => (
            <ProjectRow key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
