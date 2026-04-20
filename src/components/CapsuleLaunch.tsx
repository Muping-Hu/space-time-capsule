'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { playSound } from '@/lib/soundEngine'

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const
const EASE_EXPLODE = [0.16, 1, 0.3, 1] as const

interface CapsuleLaunchProps {
  onFinish: () => void
}

export default function CapsuleLaunch({ onFinish }: CapsuleLaunchProps) {
  const [launched, setLaunched] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => {
      setLaunched(true)
      playSound('launchIgnite')
      setTimeout(() => playSound('launchThrust'), 200)
    }, 600)
    const tw = setTimeout(() => playSound('warpWhoosh'), 1500)
    const ts = setTimeout(() => playSound('starTwinkle'), 3500)
    const t2 = setTimeout(onFinish, 5000)
    return () => { clearTimeout(t1); clearTimeout(tw); clearTimeout(ts); clearTimeout(t2) }
  }, [onFinish])

  const capsuleBody = (
    <div
      className="w-28 h-48 rounded-[2rem] overflow-hidden relative"
      style={{
        background: 'linear-gradient(180deg, #1e2d4a, #0f1a2e, #14233d)',
        border: '1px solid rgba(0,229,255,0.2)',
        boxShadow: '0 0 50px rgba(0,229,255,0.15), 0 0 100px rgba(168,85,247,0.08)',
      }}
    >
      {[0.2, 0.35, 0.65, 0.8].map((pos, i) => (
        <div
          key={i}
          className="absolute left-0 right-0 h-px"
          style={{
            top: `${pos * 100}%`,
            background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.4), transparent)',
            boxShadow: '0 0 8px rgba(0,229,255,0.3)',
          }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(0,229,255,0.06) 0%, transparent 70%)',
        }}
      />
    </div>
  )

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-10 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* ── Screen shake ── */}
      <motion.div
        className="relative"
        animate={
          launched
            ? { x: [0, -4, 4, -3, 3, -2, 1, 0], y: [0, 3, -3, 2, -2, 1, -1, 0] }
            : {}
        }
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* ── Capsule + thrust stack ── */}
        <motion.div
          className="relative"
          animate={
            launched
              ? {
                  scale: [1, 1.03, 0.7, 0.35, 0.1, 0.02, 0],
                  y: [0, -15, -100, -300, -700, -1200, -2000],
                  opacity: [1, 1, 1, 0.9, 0.5, 0.15, 0],
                }
              : {}
          }
          transition={{
            duration: 4.0,
            ease: EASE_EXPLODE,
            times: [0, 0.04, 0.15, 0.35, 0.55, 0.75, 1],
          }}
        >
          {/* Thrust flame main */}
          <motion.div
            className="absolute -bottom-20 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0, scale: 0 }}
            animate={
              launched
                ? {
                    opacity: [0, 1, 1, 1, 0.8, 0],
                    scale: [0, 1, 1.3, 1.6, 1.8, 0],
                  }
                : {}
            }
            transition={{ duration: 3.5, times: [0, 0.05, 0.2, 0.4, 0.65, 1], ease: 'easeOut' }}
          >
            <div
              className="w-14 h-40"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent, rgba(0,229,255,0.5), rgba(168,85,247,0.3), rgba(255,200,100,0.5), transparent)',
                filter: 'blur(4px)',
                borderRadius: '0 0 50% 50%',
              }}
            />
            <motion.div
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-20"
              style={{
                background:
                  'radial-gradient(ellipse, rgba(255,255,255,0.7), rgba(0,229,255,0.3), transparent)',
                filter: 'blur(2px)',
                borderRadius: '0 0 50% 50%',
              }}
              animate={{ scaleY: [1, 1.4, 0.8, 1.3, 1] }}
              transition={{ duration: 0.25, repeat: Infinity }}
            />
          </motion.div>

          {/* Secondary thruster glow */}
          <motion.div
            className="absolute -bottom-8 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={launched ? { opacity: [0, 0.6, 0.8, 0] } : {}}
            transition={{ duration: 2.5, times: [0, 0.1, 0.3, 1] }}
          >
            <div
              className="w-24 h-24 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(0,229,255,0.3), rgba(168,85,247,0.1), transparent 70%)',
                filter: 'blur(6px)',
              }}
            />
          </motion.div>

          {capsuleBody}
        </motion.div>

        {/* ── Exhaust particles ── */}
        {launched &&
          [...Array(24)].map((_, i) => (
            <motion.div
              key={`exhaust-${i}`}
              className="absolute w-0.5 rounded-full"
              style={{
                background:
                  i % 3 === 0 ? '#00e5ff' : i % 3 === 1 ? '#a855f7' : '#fff',
                left: '50%',
                top: '55%',
                boxShadow: `0 0 4px ${i % 3 === 0 ? '#00e5ff' : i % 3 === 1 ? '#a855f7' : '#fff'}`,
              }}
              initial={{ opacity: 0, y: 0, x: 0, height: 2 }}
              animate={{
                opacity: [0, 1, 0.5, 0],
                y: [0, 80 + Math.random() * 120, 200 + Math.random() * 200],
                x: (Math.random() - 0.5) * 50,
                height: [2, 6 + Math.random() * 10, 3],
              }}
              transition={{
                duration: 1.0 + Math.random() * 0.5,
                delay: 0.1 + i * 0.03,
                ease: 'easeOut',
              }}
            />
          ))}
      </motion.div>

      {/* ── Warp speed star streaks (radial) ── */}
      {launched &&
        [...Array(36)].map((_, i) => {
          const angle = (Math.PI * 2 * i) / 36
          const dist = 30 + Math.random() * 80
          return (
            <motion.div
              key={`warp-${i}`}
              className="absolute"
              style={{
                left: '50%',
                top: '45%',
              }}
              initial={{
                opacity: 0,
                width: 0,
                x: Math.cos(angle) * dist,
                y: Math.sin(angle) * dist,
                rotate: `${(angle * 180) / Math.PI + 90}deg`,
              }}
              animate={{
                opacity: [0, 0.7, 0.4, 0],
                width: [0, 50 + Math.random() * 60, 100 + Math.random() * 120],
                x: [
                  Math.cos(angle) * dist,
                  Math.cos(angle) * dist * 2,
                  Math.cos(angle) * dist * 4,
                ],
                y: [
                  Math.sin(angle) * dist,
                  Math.sin(angle) * dist * 2,
                  Math.sin(angle) * dist * 4,
                ],
              }}
              transition={{
                duration: 2.0,
                delay: 1.5 + Math.random() * 0.8,
                ease: EASE_SMOOTH,
                times: [0, 0.3, 0.7, 1],
              }}
            >
              <div
                className="h-px"
                style={{
                  background: `linear-gradient(90deg, ${i % 2 === 0 ? 'rgba(0,229,255,0.7)' : 'rgba(168,85,247,0.6)'}, transparent)`,
                }}
              />
            </motion.div>
          )
        })}

      {/* ── Galaxy immersion glow ── */}
      <motion.div
        className="absolute"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 0.3, 0.6, 0.4], scale: [0.5, 0.8, 1.2, 1.5] }}
        transition={{ duration: 3.5, delay: 1.8, times: [0, 0.3, 0.7, 1], ease: 'easeOut' }}
      >
        <div
          className="w-80 h-80 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse, rgba(120,80,200,0.2) 0%, rgba(60,40,140,0.1) 30%, rgba(0,229,255,0.05) 50%, transparent 70%)',
            filter: 'blur(20px)',
          }}
        />
      </motion.div>

      {/* ── Deep space flash ── */}
      <motion.div
        className="absolute"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: [0, 0.7, 0], scale: [0, 1.2, 2] }}
        transition={{ duration: 1.0, delay: 3.8, ease: 'easeOut' }}
      >
        <div
          className="w-48 h-48 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(200,180,255,0.4), rgba(0,229,255,0.15), transparent 70%)',
            filter: 'blur(12px)',
          }}
        />
      </motion.div>

      {/* ── Distant star point ── */}
      <motion.div
        className="absolute"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 0.6, 0.3] }}
        transition={{ duration: 2.0, delay: 3.5, times: [0, 0.2, 0.5, 0.8, 1] }}
      >
        <div
          className="w-2 h-2 rounded-full"
          style={{
            background: '#fff',
            boxShadow: '0 0 10px #00e5ff, 0 0 25px rgba(0,229,255,0.4), 0 0 50px rgba(168,85,247,0.2)',
          }}
        />
      </motion.div>

      {/* ── Status text ── */}
      <motion.div
        className="absolute bottom-16 left-0 right-0 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 0.7, 0.7, 0] }}
        transition={{ duration: 4.5, delay: 0.5, times: [0, 0.08, 0.2, 0.7, 1] }}
      >
        <p className="text-cyan-400/50 text-xs tracking-[0.3em] font-mono">
          进入银河系 · 时空跃迁中
        </p>
      </motion.div>
    </motion.div>
  )
}
