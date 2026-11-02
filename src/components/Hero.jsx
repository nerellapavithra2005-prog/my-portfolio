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

          {/* Name Row with Portrait Beside It */}
          <div className="flex items-center gap-4 md:gap-6 mb-6 flex-wrap">
            {portraitSrc && (
              <div className="relative w-14 h-14 md:w-18 md:h-18 rounded-full overflow-hidden border-2 border-signal shadow-[0_0_20px_rgba(168,85,247,0.5)] shrink-0 bg-panel">
                <img
                  src={portraitSrc}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <h1 className="text-[clamp(2.3rem,5.5vw,5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-bone">
              <span data-cursor="hot" className="name-glow">
                <ScrambleText text={personalInfo.name} as="span" trigger="mount" delay={150} />
              </span>
            </h1>
          </div>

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

        {/* Right Column: Replaced Spinning Shape with Hero Showcase Portrait */}
        <div className="relative aspect-[4/5] max-w-[420px] w-full mx-auto lg:ml-auto">
          <div className="hud-frame w-full h-full border border-bone/10 bg-panel overflow-hidden relative shadow-[0_0_40px_rgba(37,99,235,0.18)]">
            {portraitSrc ? (
              <img
                src={portraitSrc}
                alt={personalInfo.name}
                className="w-full h-full object-cover contrast-115 transition-all duration-700 hover:scale-105"
              />
            ) : (
              <div className="w-full h-full hud-grid flex items-center justify-center font-mono text-xs text-dim">
                PORTRAIT NOT LOADED
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 font-mono text-xs uppercase tracking-widest text-bone bg-ink/85 px-3 py-1 border border-bone/15 backdrop-blur-xs">
              ID · {personalInfo.brandName}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
