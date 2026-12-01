import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrambleText from './ScrambleText'
import SpotlightOverlay from './SpotlightOverlay'
import { updateSpotlight } from '../utils/spotlight'
import { journeySteps, academy, certifications } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

export default function Journey() {
  const sectionRef = useRef(null)
  const timelineRef = useRef(null)
  const lineFillRef = useRef(null)
  const nodeRefs = useRef([])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        if (lineFillRef.current) lineFillRef.current.style.transform = 'scaleY(1)'
        nodeRefs.current.forEach((node) => node?.classList.add('is-active'))
        return
      }

      // 1. Scrubbed vertical progress line that fills as you scroll down
      if (lineFillRef.current && timelineRef.current) {
        gsap.to(lineFillRef.current, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: true,
          },
        })
      }

      // 2. Timeline nodes light up as line reaches them, and un-light on scroll up
      nodeRefs.current.forEach((node) => {
        if (!node) return
        ScrollTrigger.create({
          trigger: node,
          start: 'top 70%',
          end: 'bottom top',
          onEnter: () => {
            node.classList.add('border-signal', 'bg-signal', 'shadow-[0_0_12px_#a855f7]')
            node.classList.remove('border-bone/30', 'bg-ink')
          },
          onLeaveBack: () => {
            node.classList.remove('border-signal', 'bg-signal', 'shadow-[0_0_12px_#a855f7]')
            node.classList.add('border-bone/30', 'bg-ink')
          },
        })
      })

      // 3. Entrance animation for cards with once: true
      gsap.utils.toArray('[data-journey="card"]').forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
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
    <section id="journey" ref={sectionRef} className="w-full border-t border-bone/10 px-5 md:px-10 py-8 md:py-10">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Label */}
        <div className="mb-3">
          <ScrambleText
            text="03 / Journey"
            as="div"
            className="font-mono text-xs uppercase tracking-[0.3em] text-signal"
          />
        </div>

        <h2 className="text-[clamp(2.2rem,4.5vw,4rem)] font-bold leading-[1.05] tracking-[-0.03em] text-bone mb-8">
          Career Path
        </h2>

        {/* Interactive Timeline Container */}
        <div ref={timelineRef} className="relative pl-6 md:pl-10">
          {/* Vertical Connecting Track */}
          <div className="absolute top-2 bottom-6 left-2.5 md:left-4 w-[2px] bg-bone/10 -translate-x-1/2">
            <div
              ref={lineFillRef}
              className="w-full h-full bg-signal origin-top transform scale-y-0"
            />
          </div>

          {/* Timeline Items */}
          <div className="divide-y divide-bone/10">
            {journeySteps.map((step, idx) => (
              <div
                key={step.period}
                className="group relative flex items-start gap-6 md:gap-8 py-5 first:pt-0 last:pb-0"
              >
                {/* Node indicator */}
                <div
                  ref={(el) => { nodeRefs.current[idx] = el }}
                  className="w-3.5 h-3.5 md:w-4 md:h-4 rounded-full border-2 border-bone/30 bg-ink shrink-0 mt-1.5 -ml-[21px] md:-ml-[32px] transition-all duration-300 z-10 group-hover:border-signal group-hover:shadow-[0_0_12px_#a855f7]"
                />

                {/* Open Editorial Timeline Entry with Live Cursor Highlight */}
                <div
                  data-journey="card"
                  data-cursor="hot"
                  onMouseMove={updateSpotlight}
                  className="relative overflow-hidden flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start px-4 py-3 -mx-4 -my-3 border-l-2 border-transparent group-hover:border-signal transition-colors duration-300"
                >
                  <SpotlightOverlay />
                  <div className="relative z-20 lg:col-span-4">
                    <div className="flex items-center gap-3 font-mono text-xs text-signal tracking-[0.2em] mb-1.5">
                      <span>{step.period}</span>
                      <span className="text-dim group-hover:text-bone/80 transition-colors duration-300">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="font-mono text-xs text-dim group-hover:text-bone/80 transition-colors duration-300 uppercase tracking-wider">
                      {step.organization === academy.name ? (
                        <a
                          href={academy.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-signal hover:underline"
                        >
                          {step.organization} ↗
                        </a>
                      ) : (
                        step.organization
                      )}{' '}
                      · {step.location}
                    </div>
                  </div>

                  <div className="relative z-20 lg:col-span-8">
                    <h3 className="text-xl md:text-2xl font-bold text-bone group-hover:text-signal transition-colors duration-300 mb-2">
                      {step.role}
                    </h3>

                    <p className="text-sm md:text-base text-bone/70 group-hover:text-bone/95 transition-colors duration-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Workshops */}
        {certifications.length > 0 && (
          <div id="certifications" className="mt-10 pt-8 border-t border-bone/10">
            <div className="mb-8">
              <ScrambleText
                text="04 / Credentials"
                as="div"
                className="font-mono text-xs uppercase tracking-[0.3em] text-signal mb-3"
              />
              <h2 className="text-[clamp(2.2rem,4.5vw,4rem)] font-bold leading-[1.05] tracking-[-0.03em] text-bone md:whitespace-nowrap">
                Certifications &amp; Workshops
              </h2>
            </div>

            <div className="divide-y divide-bone/10 border-y border-bone/10">
              {certifications.map((cert, idx) => (
                <div
                  key={cert.title}
                  data-journey="card"
                  data-cursor="hot"
                  onMouseMove={updateSpotlight}
                  className="group relative overflow-hidden py-6 px-4 -mx-4 border-l-2 border-transparent hover:border-signal transition-colors duration-300 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start"
                >
                  <SpotlightOverlay />
                  <div className="relative z-20 lg:col-span-4">
                    <div className="flex items-center gap-3 font-mono text-xs text-signal tracking-[0.2em] mb-1.5">
                      <span className="uppercase">{cert.date}</span>
                      <span className="text-dim group-hover:text-bone/80 transition-colors duration-300">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="font-mono text-xs text-dim group-hover:text-bone/80 transition-colors duration-300 uppercase tracking-wider">
                      {cert.issuer}
                    </div>
                  </div>

                  <div className="relative z-20 lg:col-span-8">
                    <h3 className="text-xl md:text-2xl font-bold text-bone group-hover:text-signal transition-colors duration-300 mb-2">
                      {cert.title}
                    </h3>

                    <p className="text-sm md:text-base text-bone/70 group-hover:text-bone/95 transition-colors duration-300 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
