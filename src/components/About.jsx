import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrambleText from './ScrambleText'
import SpotlightOverlay from './SpotlightOverlay'
import { updateSpotlight } from '../utils/spotlight'
import { aboutContent, skillGroups } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)
  const statsRef = useRef(null)
  const counterRefs = useRef([])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      // 1. Reveal animation for all marked elements
      if (prefersReducedMotion) {
        gsap.set('[data-about="reveal"]', { opacity: 1, y: 0 })
      } else {
        gsap.fromTo(
          '[data-about="reveal"]',
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              once: true,
            },
          },
        )
      }

      // 2. Count-up animation for stats numbers
      aboutContent.stats.forEach((stat, idx) => {
        const el = counterRefs.current[idx]
        if (!el) return

        if (prefersReducedMotion) {
          el.textContent = String(stat.value)
          return
        }

        const counter = { val: 0 }
        gsap.to(counter, {
          val: stat.value,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(counter.val).toString()
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="w-full border-t border-bone/10 px-5 md:px-10 py-8 md:py-10">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Label */}
        <div data-about="reveal" className="mb-4">
          <ScrambleText
            text={aboutContent.label}
            as="div"
            className="font-mono text-xs uppercase tracking-[0.3em] text-signal"
          />
        </div>

        {/* Two-Column Editorial Split: Summary beside Key Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-8 mb-8 border-b border-bone/10">
          <div className="lg:col-span-8">
            {/* Heading */}
            <h2
              data-about="reveal"
              className="text-[clamp(2.2rem,4.5vw,4rem)] font-bold leading-[1.05] tracking-[-0.03em] text-bone mb-5"
            >
              {aboutContent.heading}
            </h2>

            {/* Paragraph */}
            <p
              data-about="reveal"
              className="text-base md:text-xl leading-relaxed text-bone/75 font-light"
            >
              {aboutContent.paragraph}
            </p>
          </div>

          {/* Stats Column beside Summary */}
          <dl
            ref={statsRef}
            data-about="reveal"
            className="lg:col-span-4 lg:border-l lg:border-bone/10 lg:pl-8 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6 lg:gap-5"
          >
            {aboutContent.stats.map((stat, idx) => (
              <div
                key={stat.label}
                data-cursor="hot"
                onMouseMove={updateSpotlight}
                className="group relative overflow-hidden flex flex-col px-3 py-2 -mx-3 rounded-none border-l-2 border-transparent hover:border-signal transition-colors duration-300 lg:border-b lg:border-b-bone/10 lg:pb-4 lg:last:border-b-0 lg:last:pb-2"
              >
                <SpotlightOverlay />
                <dd className="relative z-20 text-3xl md:text-5xl font-bold text-bone group-hover:text-signal transition-colors duration-300 tracking-tight">
                  <span ref={(el) => { counterRefs.current[idx] = el }}>
                    0
                  </span>
                  <span className="text-signal">{stat.suffix}</span>
                </dd>
                <dt className="relative z-20 font-mono text-[10px] md:text-xs uppercase tracking-[0.22em] text-dim group-hover:text-bone/85 transition-colors duration-300 mt-1.5">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        <div>

          {/* Technical Skills Header — full section scale matching Projects & Career Path */}
          <div data-about="reveal" className="mb-8">
            <ScrambleText
              text="Capabilities"
              as="div"
              className="font-mono text-xs uppercase tracking-[0.3em] text-signal mb-3"
            />
            <h2 className="text-[clamp(2.2rem,4.5vw,4rem)] font-bold leading-[1.05] tracking-[-0.03em] text-bone">
              Technical Skills
            </h2>
          </div>

          {/* Interactive Skill Rows with Cursor Spotlight & Highlighted Signal Pills */}
          <div data-about="reveal" className="divide-y divide-bone/10 border-t border-bone/10">
            {skillGroups.map((group, idx) => (
              <div
                key={group.title}
                onMouseMove={updateSpotlight}
                className="group relative overflow-hidden py-5 px-3 -mx-3 border-l-2 border-transparent hover:border-signal transition-colors duration-300 flex flex-col md:flex-row md:items-center gap-3 md:gap-8"
              >
                <SpotlightOverlay />
                <div className="relative z-20 md:w-72 shrink-0 flex items-center gap-3">
                  <span className="font-mono text-xs text-signal">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h4 className="text-base md:text-lg font-semibold text-bone group-hover:text-signal transition-colors duration-300">
                    {group.title}
                  </h4>
                </div>
                <div className="relative z-20 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      data-cursor="hot"
                      className="px-3 py-1.5 bg-signal/12 text-bone/90 font-mono text-xs tracking-wide hover:bg-signal hover:text-ink hover:shadow-[0_0_16px_rgba(168,85,247,0.45)] transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
