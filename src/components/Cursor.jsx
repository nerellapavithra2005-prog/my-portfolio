import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Only enable on fine pointer devices without reduced motion
    if (!isFinePointer || prefersReducedMotion) {
      return
    }

    document.body.classList.add('has-cursor')

    // 1. Center elements on coordinates and make visible
    gsap.set([dotRef.current, ringRef.current], {
      opacity: 1,
      xPercent: -50,
      yPercent: -50,
    })

    const xTo = gsap.quickTo(ringRef.current, 'x', { duration: 0.35, ease: 'power3.out' })
    const yTo = gsap.quickTo(ringRef.current, 'y', { duration: 0.35, ease: 'power3.out' })

    // 2. High-Performance Canvas Smoke Trail
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    let particles = []
    let lastX = 0
    let lastY = 0

    // Spawn smoke puff particles
    const spawnSmoke = (x, y, isOverName = false) => {
      const count = isOverName ? 2 : 3
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2
        const speed = Math.random() * 0.7 + 0.25
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.35,
          radius: isOverName ? Math.random() * 4 + 4 : Math.random() * 5 + 6,
          maxRadius: isOverName ? Math.random() * 18 + 12 : Math.random() * 26 + 18,
          growthRate: Math.random() * 0.35 + 0.2,
          alpha: isOverName ? Math.random() * 0.35 + 0.25 : Math.random() * 0.4 + 0.3,
          decay: Math.random() * 0.01 + 0.008,
          isWhite: isOverName,
          isAccent: !isOverName && Math.random() < 0.35,
        })
      }

      if (particles.length > 80) {
        particles.splice(0, particles.length - 80)
      }
    }

    const onPointerMove = (e) => {
      gsap.set(dotRef.current, { x: e.clientX, y: e.clientY })
      xTo(e.clientX)
      yTo(e.clientY)

      const isOverName = Boolean(e.target?.closest('.name-glow'))
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY)
      if (dist > 4) {
        spawnSmoke(e.clientX, e.clientY, isOverName)
        lastX = e.clientX
        lastY = e.clientY
      }
    }

    const onPointerOver = (e) => {
      const isName = Boolean(e.target.closest('.name-glow'))
      const isHot = Boolean(e.target.closest('a, button, input, textarea, [data-cursor="hot"]'))

      if (isName) {
        gsap.to(ringRef.current, {
          scale: 1.45,
          borderColor: 'rgba(255, 255, 255, 0.85)',
          duration: 0.25,
        })
      } else if (isHot) {
        gsap.to(ringRef.current, {
          scale: 1.8,
          borderColor: '#a855f7',
          duration: 0.2,
        })
      } else {
        gsap.to(ringRef.current, {
          scale: 1,
          borderColor: 'rgba(232, 230, 223, 0.6)',
          duration: 0.2,
        })
      }
    }

    window.addEventListener('pointermove', onPointerMove)
    document.addEventListener('pointerover', onPointerOver)

    // Animation loop for billowing smoke
    let animationId
    const render = () => {
      animationId = requestAnimationFrame(render)

      if (particles.length === 0) return

      ctx.clearRect(0, 0, width, height)

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.radius += p.growthRate
        p.alpha -= p.decay

        if (p.alpha <= 0 || p.radius >= p.maxRadius) {
          particles.splice(i, 1)
          continue
        }

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius)
        if (p.isWhite) {
          gradient.addColorStop(0, `rgba(255, 255, 255, ${p.alpha * 0.95})`)
          gradient.addColorStop(0.5, `rgba(216, 180, 254, ${p.alpha * 0.4})`)
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')
        } else if (p.isAccent) {
          gradient.addColorStop(0, `rgba(168, 85, 247, ${p.alpha * 0.85})`)
          gradient.addColorStop(0.5, `rgba(168, 85, 247, ${p.alpha * 0.3})`)
          gradient.addColorStop(1, 'rgba(168, 85, 247, 0)')
        } else {
          gradient.addColorStop(0, `rgba(232, 230, 223, ${p.alpha * 0.7})`)
          gradient.addColorStop(0.5, `rgba(138, 143, 152, ${p.alpha * 0.25})`)
          gradient.addColorStop(1, 'rgba(8, 9, 12, 0)')
        }

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    render()

    return () => {
      cancelAnimationFrame(animationId)
      document.body.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerover', onPointerOver)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[997]"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-[6px] h-[6px] rounded-full bg-signal pointer-events-none z-[999] opacity-0"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-[36px] h-[36px] rounded-full border border-bone/60 pointer-events-none z-[999] opacity-0"
      />
    </>
  )
}
