import ScrambleText from './ScrambleText'
import SpotlightOverlay from './SpotlightOverlay'
import { updateSpotlight } from '../utils/spotlight'
import { personalInfo } from '../data/portfolioData'

const portraitModules = import.meta.glob('../assets/about/about-portrait.*', {
  eager: true,
  import: 'default',
})
const portraitSrc = Object.values(portraitModules)[0] || null

export default function Hero() {
  return (
    <section id="home" className="relative w-full px-5 md:px-10 pt-24 pb-10 flex items-center">
      <div className="max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-10 lg:gap-14 items-center">
        {/* Left Column: Heading, Role & Bio */}
        <div className="z-10">
          {/* Name Headline */}
          <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-bone mb-3">
            <span data-cursor="hot" className="name-glow">
              <ScrambleText text={personalInfo.name} as="span" trigger="mount" delay={150} />
            </span>
          </h1>

          <p className="font-mono text-sm md:text-base uppercase tracking-[0.2em] text-signal mb-4">
            {personalInfo.role}
          </p>

          <p className="text-base md:text-lg text-bone/75 max-w-lg mb-5 leading-relaxed">
            {personalInfo.summary}
          </p>

          {/* Clean Scannable Core Focus Strip */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-7 font-mono text-xs text-dim">
            {personalInfo.highlights.map((item, idx) => (
              <span key={item} className="flex items-center gap-4">
                <span
                  data-cursor="hot"
                  className="text-bone/85 hover:text-signal transition-colors duration-200"
                >
                  {item}
                </span>
                {idx < personalInfo.highlights.length - 1 && (
                  <span className="text-signal/60">·</span>
                )}
              </span>
            ))}
          </div>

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
        <div className="flex items-center justify-center">
          <div
            data-cursor="hot"
            onMouseMove={updateSpotlight}
            className="group/img relative w-[280px] h-[280px] md:w-[380px] md:h-[380px] shrink-0"
          >

            {/* Outer glow ring — animated pulse */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none transition-transform duration-500 group-hover/img:scale-105"
              style={{
                background: 'radial-gradient(circle, rgba(168,85,247,0.2) 60%, transparent 80%)',
                animation: 'pulse-ring 3s ease-in-out infinite',
              }}
            />

            {/* Violet border ring */}
            <div
              className="absolute inset-0 rounded-full border-2 border-signal/60 group-hover/img:border-signal pointer-events-none transition-colors duration-300"
              style={{ boxShadow: '0 0 28px rgba(168,85,247,0.5), inset 0 0 20px rgba(168,85,247,0.08)' }}
            />

            {/* Thin inner ring for depth */}
            <div className="absolute inset-[6px] rounded-full border border-bone/10 pointer-events-none z-20" />

            {/* Portrait image clipped to circle with cursor spotlight */}
            <div className="absolute inset-[3px] rounded-full overflow-hidden bg-panel">
              {portraitSrc ? (
                <img
                  src={portraitSrc}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/img:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-mono text-xs text-dim">
                  NO IMAGE
                </div>
              )}
              <SpotlightOverlay variant="circle" />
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
