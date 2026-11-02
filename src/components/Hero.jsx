import ScrambleText from './ScrambleText'
import { personalInfo } from '../data/portfolioData'

const portraitModules = import.meta.glob('../assets/about/about-portrait.*', {
  eager: true,
  import: 'default',
})
const portraitSrc = Object.values(portraitModules)[0] || null

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full px-5 md:px-10 pt-28 pb-16 flex items-center">
      <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Column: Heading, Avatar Thumbnail, Role & Bio */}
        <div className="z-10">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-signal mb-5">
            <ScrambleText text={`// HUD SYSTEM ONLINE · ${personalInfo.city}`} trigger="mount" />
          </div>

          {/* Name Headline */}
          <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-bone mb-6">
            <span data-cursor="hot" className="name-glow">
              <ScrambleText text={personalInfo.name} as="span" trigger="mount" delay={150} />
            </span>
          </h1>

          <p className="font-mono text-sm md:text-base uppercase tracking-[0.2em] text-signal mb-6">
            {personalInfo.role}
          </p>

          <p className="text-base md:text-lg text-bone/70 max-w-lg mb-8 leading-relaxed">
            Data Analyst & Software Engineer specializing in turning complex datasets into executive dashboards, predictive architectures, and actionable business intelligence.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#about"
              className="px-6 py-3 bg-signal text-ink font-mono text-xs uppercase tracking-[0.2em] font-semibold hover:bg-signal/90 transition-colors"
            >
              Explore Profile
            </a>
            <a
              href="#projects"
              className="px-6 py-3 border border-bone/20 text-bone font-mono text-xs uppercase tracking-[0.2em] hover:border-signal hover:text-signal transition-colors"
            >
              View Work
            </a>
          </div>
        </div>

        {/* Right Column: Circular Portrait */}
        <div className="flex items-center justify-center lg:justify-end">
          <div className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px] shrink-0">

            {/* Outer glow ring — animated pulse */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(168,85,247,0.18) 60%, transparent 80%)',
                animation: 'pulse-ring 3s ease-in-out infinite',
              }}
            />

            {/* Violet border ring */}
            <div
              className="absolute inset-0 rounded-full border-2 border-signal/60 pointer-events-none"
              style={{ boxShadow: '0 0 28px rgba(168,85,247,0.5), inset 0 0 20px rgba(168,85,247,0.08)' }}
            />

            {/* Thin inner ring for depth */}
            <div className="absolute inset-[6px] rounded-full border border-bone/10 pointer-events-none" />

            {/* Portrait image clipped to circle */}
            <div className="absolute inset-[3px] rounded-full overflow-hidden bg-panel">
              {portraitSrc ? (
                <img
                  src={portraitSrc}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-mono text-xs text-dim">
                  NO IMAGE
                </div>
              )}
            </div>

            {/* HUD label bottom */}
            <div
              className="absolute -bottom-7 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.25em] text-signal whitespace-nowrap"
            >
              ◈ {personalInfo.brandName}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
