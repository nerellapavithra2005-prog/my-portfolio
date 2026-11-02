import { useEffect, useRef } from 'react'
import galaxyBgSrc from '../assets/galaxy-bg.jpg'

export default function GalaxyBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Resize handler
    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      initStars()
    }
    window.addEventListener('resize', onResize)

    // Mouse parallax tracking
    let targetMouseX = 0
    let targetMouseY = 0
    let mouseX = 0
    let mouseY = 0

    const onPointerMove = (e) => {
      targetMouseX = (e.clientX / width - 0.5) * 40
      targetMouseY = (e.clientY / height - 0.5) * 40
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    // Star collection
    let stars = []
    const STAR_COUNT = Math.min(320, Math.floor((width * height) / 4500))

    const initStars = () => {
      stars = []
      for (let i = 0; i < STAR_COUNT; i += 1) {
        const depth = Math.random() // 0 = far, 1 = near
        // Color variation: 70% pure white, 20% soft violet/lavender, 10% ice blue
        const colorType = Math.random()
        let color = '255, 255, 255'
        if (colorType > 0.8) {
          color = '216, 180, 254' // violet/purple
        } else if (colorType > 0.7) {
          color = '186, 230, 253' // ice cyan
        }

        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          depth,
          size: depth * 1.8 + 0.5,
          baseAlpha: Math.random() * 0.55 + 0.25,
          twinkleSpeed: Math.random() * 0.03 + 0.008,
          twinklePhase: Math.random() * Math.PI * 2,
          color,
          vx: (Math.random() - 0.5) * 0.08 * (depth + 0.2),
          vy: (Math.random() * 0.15 + 0.05) * (depth + 0.3),
        })
      }
    }

    initStars()

    // Shooting stars (meteors)
    let meteors = []
    const spawnMeteor = () => {
      const startX = Math.random() * width * 0.9 + width * 0.05
      const startY = Math.random() * (height * 0.4)
      const length = Math.random() * 90 + 70
      const speed = Math.random() * 7 + 9
      const angle = (Math.PI / 4) + (Math.random() - 0.5) * 0.35 // roughly 45 degrees

      meteors.push({
        x: startX,
        y: startY,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        length,
        life: 1.0,
        decay: Math.random() * 0.025 + 0.018,
      })
    }

    let meteorTimer = 0

    // Render loop
    let animationId
    let isVisible = true

    const onVisibilityChange = () => {
      isVisible = document.visibilityState === 'visible'
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    const render = () => {
      animationId = requestAnimationFrame(render)

      if (!isVisible) return

      // Smooth mouse parallax
      mouseX += (targetMouseX - mouseX) * 0.05
      mouseY += (targetMouseY - mouseY) * 0.05

      ctx.clearRect(0, 0, width, height)

      // 1. Draw procedural stars
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i]

        if (!prefersReducedMotion) {
          s.twinklePhase += s.twinkleSpeed
          s.x += s.vx
          s.y += s.vy

          // Wrap around edges
          if (s.x < 0) s.x = width
          if (s.x > width) s.x = 0
          if (s.y < 0) s.y = height
          if (s.y > height) s.y = 0
        }

        const parallaxX = s.x + mouseX * s.depth
        const parallaxY = s.y + mouseY * s.depth

        const twinkle = Math.sin(s.twinklePhase) * 0.35
        const alpha = Math.max(0.1, Math.min(1, s.baseAlpha + twinkle))

        ctx.fillStyle = `rgba(${s.color}, ${alpha})`
        ctx.beginPath()
        ctx.arc(parallaxX, parallaxY, s.size, 0, Math.PI * 2)
        ctx.fill()

        // Near stars get faint 4-point diffraction cross glow
        if (s.depth > 0.85 && alpha > 0.6) {
          ctx.strokeStyle = `rgba(${s.color}, ${alpha * 0.25})`
          ctx.lineWidth = 0.5
          ctx.beginPath()
          ctx.moveTo(parallaxX - s.size * 3, parallaxY)
          ctx.lineTo(parallaxX + s.size * 3, parallaxY)
          ctx.moveTo(parallaxX, parallaxY - s.size * 3)
          ctx.lineTo(parallaxX, parallaxY + s.size * 3)
          ctx.stroke()
        }
      }

      // 2. Animate Shooting Stars
      if (!prefersReducedMotion) {
        meteorTimer += 1
        // Spawn meteor roughly every 5-8 seconds (300-500 frames)
        if (meteorTimer > 350 && Math.random() < 0.02) {
          spawnMeteor()
          meteorTimer = 0
        }

        for (let m = meteors.length - 1; m >= 0; m -= 1) {
          const meteor = meteors[m]
          meteor.x += meteor.dx
          meteor.y += meteor.dy
          meteor.life -= meteor.decay

          if (meteor.life <= 0 || meteor.x > width + 100 || meteor.y > height + 100) {
            meteors.splice(m, 1)
            continue
          }

          const tailX = meteor.x - (meteor.dx / Math.hypot(meteor.dx, meteor.dy)) * meteor.length
          const tailY = meteor.y - (meteor.dy / Math.hypot(meteor.dx, meteor.dy)) * meteor.length

          const meteorGrad = ctx.createLinearGradient(tailX, tailY, meteor.x, meteor.y)
          meteorGrad.addColorStop(0, 'rgba(216, 180, 254, 0)')
          meteorGrad.addColorStop(0.7, `rgba(168, 85, 247, ${meteor.life * 0.5})`)
          meteorGrad.addColorStop(1, `rgba(255, 255, 255, ${meteor.life * 0.95})`)

          ctx.strokeStyle = meteorGrad
          ctx.lineWidth = 1.5
          ctx.beginPath()
          ctx.moveTo(tailX, tailY)
          ctx.lineTo(meteor.x, meteor.y)
          ctx.stroke()
        }
      }
    }

    render()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden select-none"
      style={{ zIndex: -1 }}
    >
      {/* 1. Solid ink base so nothing bleeds through */}
      <div className="absolute inset-0 bg-[#08090c]" />

      {/* 2. Deep Space Cosmic Nebula Image — visible, no blend mode that blacks out */}
      <img
        src={galaxyBgSrc}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.55 }}
      />

      {/* 3. Dark vignette overlay to keep text legible */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, transparent 25%, rgba(8,9,12,0.55) 70%, rgba(8,9,12,0.85) 100%)',
        }}
      />
      {/* Top + bottom fade to ink */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(8,9,12,0.55) 0%, transparent 18%, transparent 82%, rgba(8,9,12,0.75) 100%)',
        }}
      />

      {/* 4. Procedural Twinkling Starfield Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  )
}
