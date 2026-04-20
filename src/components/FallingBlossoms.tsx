'use client'

import { useEffect, useRef, useCallback } from 'react'

interface Blossom {
  x: number
  y: number
  size: number
  rotation: number
  rotationSpeed: number
  fallSpeed: number
  swayPhase: number
  swaySpeed: number
  swayAmp: number
  color: string
  opacity: number
}

const COLORS = ['#ff8fa3', '#ffb3c1', '#ffccd5', '#ffa0b4', '#ffc2d1']
const BLOSSOM_COUNT = 15

function drawBlossom(
  ctx: CanvasRenderingContext2D,
  b: Blossom,
) {
  ctx.save()
  ctx.translate(b.x, b.y)
  ctx.rotate((b.rotation * Math.PI) / 180)
  ctx.globalAlpha = b.opacity

  const petalAngles = [0, 72, 144, 216, 288]
  for (const angle of petalAngles) {
    const rad = ((angle - 90) * Math.PI) / 180
    const dist = b.size * 0.35
    const px = Math.cos(rad) * dist
    const py = Math.sin(rad) * dist

    ctx.save()
    ctx.translate(px, py)
    ctx.rotate((angle * Math.PI) / 180)

    const pw = b.size * 0.22
    const ph = b.size * 0.3

    ctx.beginPath()
    ctx.moveTo(0, -ph)
    ctx.bezierCurveTo(-pw * 1.3, -ph * 0.6, -pw * 1.3, ph * 0.6, 0, ph * 0.7)
    ctx.bezierCurveTo(pw * 1.3, ph * 0.6, pw * 1.3, -ph * 0.6, 0, -ph)
    ctx.closePath()

    ctx.fillStyle = b.color
    ctx.globalAlpha = b.opacity * 0.25
    ctx.shadowColor = b.color
    ctx.shadowBlur = b.size * 0.4
    ctx.fill()

    ctx.globalAlpha = b.opacity * 0.4
    ctx.shadowBlur = 0
    ctx.beginPath()
    ctx.moveTo(0, -ph * 0.8)
    ctx.bezierCurveTo(-pw * 0.8, -ph * 0.3, -pw * 0.8, ph * 0.3, 0, ph * 0.5)
    ctx.bezierCurveTo(pw * 0.8, ph * 0.3, pw * 0.8, -ph * 0.3, 0, -ph * 0.8)
    ctx.closePath()
    ctx.fillStyle = b.color
    ctx.fill()

    ctx.globalAlpha = b.opacity * 0.3
    ctx.beginPath()
    ctx.moveTo(0, -ph * 0.6)
    ctx.lineTo(0, ph * 0.4)
    ctx.strokeStyle = b.color
    ctx.lineWidth = 0.4
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(-pw * 0.3, ph * 0.2)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(pw * 0.3, ph * 0.2)
    ctx.stroke()

    ctx.restore()
  }

  ctx.globalAlpha = b.opacity * 0.5
  ctx.beginPath()
  ctx.arc(0, 0, b.size * 0.06, 0, Math.PI * 2)
  ctx.fillStyle = '#ffd6e0'
  ctx.fill()

  for (let i = 0; i < 3; i++) {
    const fa = (i * 120 * Math.PI) / 180
    ctx.beginPath()
    ctx.arc(Math.cos(fa) * b.size * 0.04, Math.sin(fa) * b.size * 0.04, b.size * 0.02, 0, Math.PI * 2)
    ctx.fillStyle = b.color
    ctx.globalAlpha = b.opacity * 0.45
    ctx.fill()
  }

  ctx.restore()
}

export default function FallingBlossoms() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const blossomsRef = useRef<Blossom[]>([])
  const animRef = useRef<number>(0)

  const createBlossom = useCallback((w: number, h: number, fromTop = true): Blossom => ({
    x: Math.random() * w,
    y: fromTop ? -30 - Math.random() * 60 : Math.random() * h,
    size: 16 + Math.random() * 22,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 0.8,
    fallSpeed: 0.3 + Math.random() * 0.5,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.01 + Math.random() * 0.015,
    swayAmp: 15 + Math.random() * 30,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    opacity: 0.4 + Math.random() * 0.4,
  }), [])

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
    }

    resize()
    window.addEventListener('resize', resize)

    const w = () => window.innerWidth
    const h = () => window.innerHeight

    blossomsRef.current = Array.from({ length: BLOSSOM_COUNT }, () =>
      createBlossom(w(), h(), false)
    )

    const draw = () => {
      ctx.clearRect(0, 0, w(), h())

      for (const b of blossomsRef.current) {
        b.y += b.fallSpeed
        b.swayPhase += b.swaySpeed
        b.x += Math.sin(b.swayPhase) * 0.5
        b.rotation += b.rotationSpeed

        if (b.y > h() + 40) {
          Object.assign(b, createBlossom(w(), h(), true))
        }

        drawBlossom(ctx, b)
      }

      animRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animRef.current)
    }
  }, [createBlossom])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 15 }}
    />
  )
}
