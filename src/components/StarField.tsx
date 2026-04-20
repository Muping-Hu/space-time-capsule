'use client'

import { useEffect, useRef, useCallback } from 'react'

interface Star {
  x: number
  y: number
  size: number
  speed: number
  opacity: number
  twinklePhase: number
  twinkleSpeed: number
}

interface Galaxy {
  x: number
  y: number
  rx: number
  ry: number
  angle: number
  arms: number
  brightness: number
  colorR: number
  colorG: number
  colorB: number
  rotationSpeed: number
  driftX: number
  driftY: number
}

export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const starsRef = useRef<Star[]>([])
  const galaxiesRef = useRef<Galaxy[]>([])
  const animRef = useRef<number>(0)

  const initStars = useCallback((width: number, height: number) => {
    const count = Math.floor((width * height) / 2000)
    starsRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.3,
      speed: Math.random() * 0.15 + 0.02,
      opacity: Math.random() * 0.7 + 0.3,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
    }))
  }, [])

  const initGalaxies = useCallback((width: number, height: number) => {
    galaxiesRef.current = [
      {
        x: width * 0.15,
        y: height * 0.2,
        rx: Math.min(width, height) * 0.18,
        ry: Math.min(width, height) * 0.06,
        angle: -0.4,
        arms: 2,
        brightness: 0.07,
        colorR: 100,
        colorG: 140,
        colorB: 255,
        rotationSpeed: 0.0001,
        driftX: 0.005,
        driftY: 0.003,
      },
      {
        x: width * 0.82,
        y: height * 0.7,
        rx: Math.min(width, height) * 0.22,
        ry: Math.min(width, height) * 0.08,
        angle: 0.6,
        arms: 3,
        brightness: 0.06,
        colorR: 200,
        colorG: 130,
        colorB: 255,
        rotationSpeed: -0.00008,
        driftX: -0.004,
        driftY: 0.002,
      },
      {
        x: width * 0.55,
        y: height * 0.88,
        rx: Math.min(width, height) * 0.14,
        ry: Math.min(width, height) * 0.05,
        angle: 1.2,
        arms: 2,
        brightness: 0.05,
        colorR: 0,
        colorG: 200,
        colorB: 230,
        rotationSpeed: 0.00012,
        driftX: 0.003,
        driftY: -0.004,
      },
      {
        x: width * 0.9,
        y: height * 0.12,
        rx: Math.min(width, height) * 0.1,
        ry: Math.min(width, height) * 0.035,
        angle: -0.8,
        arms: 2,
        brightness: 0.04,
        colorR: 255,
        colorG: 180,
        colorB: 100,
        rotationSpeed: 0.00006,
        driftX: -0.002,
        driftY: 0.003,
      },
    ]
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      ctx.scale(dpr, dpr)
      initStars(window.innerWidth, window.innerHeight)
      initGalaxies(window.innerWidth, window.innerHeight)
    }

    resize()
    window.addEventListener('resize', resize)

    const drawGalaxy = (g: Galaxy) => {
      ctx.save()
      ctx.translate(g.x, g.y)
      ctx.rotate(g.angle)

      const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, g.rx * 0.4)
      coreGrad.addColorStop(0, `rgba(${g.colorR}, ${g.colorG}, ${g.colorB}, ${g.brightness * 2.5})`)
      coreGrad.addColorStop(0.3, `rgba(${g.colorR}, ${g.colorG}, ${g.colorB}, ${g.brightness * 1.2})`)
      coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = coreGrad
      ctx.beginPath()
      ctx.ellipse(0, 0, g.rx * 0.4, g.ry * 0.4, 0, 0, Math.PI * 2)
      ctx.fill()

      for (let arm = 0; arm < g.arms; arm++) {
        const baseAngle = (Math.PI * 2 * arm) / g.arms + g.angle
        const points = 60
        for (let i = 0; i < points; i++) {
          const t = i / points
          const spiralAngle = baseAngle + t * 3.5
          const dist = t * g.rx
          const spread = (1 - t * 0.5) * g.ry * 0.6
          const ox = Math.cos(spiralAngle) * dist
          const oy = Math.sin(spiralAngle) * dist * (g.ry / g.rx)

          for (let s = 0; s < 3; s++) {
            const sx = ox + (Math.random() - 0.5) * spread * 2
            const sy = oy + (Math.random() - 0.5) * spread * 2
            const starSize = (1 - t) * 1.2 + Math.random() * 0.5
            const alpha = g.brightness * (1 - t * 0.7) * (0.5 + Math.random() * 0.5)

            ctx.beginPath()
            ctx.arc(sx * 2, sy * 2, starSize, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(${g.colorR}, ${g.colorG}, ${g.colorB}, ${alpha})`
            ctx.fill()
          }

          const dustSize = (1 - t) * 8 + Math.random() * 4
          const dustAlpha = g.brightness * 0.25 * (1 - t * 0.8)
          const dustGrad = ctx.createRadialGradient(ox * 2, oy * 2, 0, ox * 2, oy * 2, dustSize)
          dustGrad.addColorStop(0, `rgba(${g.colorR}, ${g.colorG}, ${g.colorB}, ${dustAlpha})`)
          dustGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
          ctx.fillStyle = dustGrad
          ctx.beginPath()
          ctx.arc(ox * 2, oy * 2, dustSize, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      ctx.restore()
    }

    const draw = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)

      for (const g of galaxiesRef.current) {
        g.angle += g.rotationSpeed
        g.x += g.driftX
        g.y += g.driftY
        if (g.x < -200) g.x = w + 200
        if (g.x > w + 200) g.x = -200
        if (g.y < -200) g.y = h + 200
        if (g.y > h + 200) g.y = -200
        drawGalaxy(g)
      }

      for (const star of starsRef.current) {
        star.twinklePhase += star.twinkleSpeed
        const flicker = 0.5 + 0.5 * Math.sin(star.twinklePhase)
        const alpha = star.opacity * flicker

        star.y += star.speed
        if (star.y > h) {
          star.y = -2
          star.x = Math.random() * w
        }

        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200, 220, 255, ${alpha})`
        ctx.fill()

        if (star.size > 1.4) {
          ctx.beginPath()
          ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2)
          const grad = ctx.createRadialGradient(
            star.x, star.y, 0,
            star.x, star.y, star.size * 3
          )
          grad.addColorStop(0, `rgba(130, 200, 255, ${alpha * 0.3})`)
          grad.addColorStop(1, 'rgba(130, 200, 255, 0)')
          ctx.fillStyle = grad
          ctx.fill()
        }
      }

      animRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animRef.current)
    }
  }, [initStars, initGalaxies])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}
