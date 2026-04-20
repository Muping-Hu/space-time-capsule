'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { playSound, initAudio } from '@/lib/soundEngine'

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const
const EASE_SHARP = [0.76, 0, 0.24, 1] as const
const EASE_SPRING = [0.34, 1.56, 0.64, 1] as const

interface CapsuleSealProps {
  letterContent: string
  onFinish: () => void
}

export default function CapsuleSeal({ letterContent, onFinish }: CapsuleSealProps) {
  const [phase, setPhase] = useState<'folding' | 'forming' | 'locking' | 'done'>('folding')

  useEffect(() => {
    initAudio()
    playSound('dataStream')
    const t1 = setTimeout(() => {
      setPhase('forming')
      playSound('capsuleForm')
    }, 1600)
    const t2 = setTimeout(() => {
      setPhase('locking')
      playSound('lockSeal')
    }, 2800)
    const t3 = setTimeout(() => setPhase('done'), 3800)
    const t4 = setTimeout(onFinish, 4300)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4) }
  }, [onFinish])

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="relative flex flex-col items-center" style={{ perspective: 1200 }}>

        {/* ── Letter 3D fold ── */}
        <motion.div
          className="absolute"
          initial={{
            opacity: 1,
            scale: 1,
            rotateX: 0,
            rotateY: 0,
            y: 0,
          }}
          animate={{
            opacity: [1, 1, 1, 0],
            scale: [1, 0.85, 0.3, 0],
            rotateX: [0, 0, 80, 120],
            rotateY: [0, -10, -30, -45],
            y: [0, 10, -40, -80],
          }}
          transition={{
            duration: 1.6,
            ease: EASE_SHARP,
            times: [0, 0.3, 0.7, 1],
          }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            className="w-64 h-80 rounded-lg p-6 text-white/70 text-xs leading-relaxed overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <p className="line-clamp-[10]">{letterContent}</p>
          </div>
        </motion.div>

        {/* ── Data stream particles ── */}
        {[...Array(18)].map((_, i) => {
          const srcX = (Math.random() - 0.5) * 260
          const srcY = (Math.random() - 0.5) * 360
          const color = i % 3 === 0 ? '#00e5ff' : i % 3 === 1 ? '#a855f7' : '#38bdf8'
          return (
            <motion.div
              key={`stream-${i}`}
              className="absolute rounded-full"
              style={{
                width: 2 + Math.random() * 2,
                height: 2 + Math.random() * 2,
                background: color,
                boxShadow: `0 0 8px ${color}, 0 0 16px ${color}40`,
              }}
              initial={{ opacity: 0, x: srcX, y: srcY, scale: 0 }}
              animate={{
                opacity: [0, 1, 1, 0],
                scale: [0, 1.5, 0.8, 0],
                x: [srcX, srcX * 0.4, 0],
                y: [srcY, srcY * 0.4, 0],
              }}
              transition={{
                duration: 1.2 + Math.random() * 0.4,
                delay: 0.5 + i * 0.05,
                ease: EASE_SMOOTH,
                times: [0, 0.3, 0.7, 1],
              }}
            />
          )
        })}

        {/* ── Data stream trails ── */}
        {[...Array(6)].map((_, i) => {
          const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.5
          const dist = 100 + Math.random() * 60
          const color = i % 2 === 0 ? '#00e5ff' : '#a855f7'
          return (
            <motion.div
              key={`trail-${i}`}
              className="absolute"
              style={{
                width: 1,
                height: 40 + Math.random() * 40,
                background: `linear-gradient(to bottom, ${color}80, transparent)`,
                left: '50%',
                top: '50%',
                transformOrigin: 'top center',
              }}
              initial={{
                opacity: 0,
                x: Math.cos(angle) * dist,
                y: Math.sin(angle) * dist,
                rotate: `${(angle * 180) / Math.PI + 90}deg`,
                scaleY: 0,
              }}
              animate={{
                opacity: [0, 0.8, 0],
                scaleY: [0, 1, 0.5],
              }}
              transition={{
                duration: 1.0,
                delay: 0.8 + i * 0.1,
                ease: 'easeOut',
              }}
            />
          )
        })}

        {/* ── Capsule forming ── */}
        <motion.div
          className="relative"
          initial={{ scale: 0, opacity: 0, rotateY: -180 }}
          animate={{
            scale: [0, 0.3, 0.7, 1.05, 1],
            opacity: [0, 0.5, 0.9, 1, 1],
            rotateY: [-180, -90, -30, 5, 0],
          }}
          transition={{
            duration: 1.4,
            delay: 1.4,
            ease: EASE_SPRING,
            times: [0, 0.2, 0.5, 0.85, 1],
          }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            className="relative w-28 h-48 rounded-[2rem] overflow-hidden"
            style={{
              background: 'linear-gradient(180deg, #1e2d4a 0%, #0f1a2e 35%, #14233d 65%, #1a2d4d 100%)',
              border: '1px solid rgba(0,229,255,0.18)',
              boxShadow:
                '0 0 50px rgba(0,229,255,0.12), 0 0 100px rgba(168,85,247,0.06), inset 0 0 40px rgba(0,229,255,0.04)',
            }}
          >
            {/* Horizontal ring lines */}
            {[0.2, 0.35, 0.65, 0.8].map((pos, i) => (
              <motion.div
                key={i}
                className="absolute left-0 right-0 h-px"
                style={{
                  top: `${pos * 100}%`,
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(0,229,255,0.3) 20%, rgba(0,229,255,0.5) 50%, rgba(0,229,255,0.3) 80%, transparent 100%)',
                  boxShadow: '0 0 8px rgba(0,229,255,0.2)',
                }}
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 2.0 + i * 0.1, duration: 0.4, ease: EASE_SMOOTH }}
              />
            ))}

            {/* Center glow pulse */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(0,229,255,0.08) 0%, transparent 70%)',
              }}
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Vertical seam line */}
            <div
              className="absolute left-1/2 -translate-x-1/2 top-[35%] bottom-[35%] w-px"
              style={{
                background: 'linear-gradient(180deg, transparent, rgba(0,229,255,0.2), rgba(168,85,247,0.3), rgba(0,229,255,0.2), transparent)',
              }}
            />

            {/* Top cap */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-4 rounded-b-md"
              style={{
                background: 'linear-gradient(180deg, rgba(0,229,255,0.12), transparent)',
                border: '1px solid rgba(0,229,255,0.15)',
                borderTop: 'none',
              }}
            />
            {/* Bottom cap */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-4 rounded-t-md"
              style={{
                background: 'linear-gradient(0deg, rgba(0,229,255,0.12), transparent)',
                border: '1px solid rgba(0,229,255,0.15)',
                borderBottom: 'none',
              }}
            />
          </div>
        </motion.div>

        {/* ── Door lock indicators ── */}
        {(phase === 'locking' || phase === 'done') && (
          <>
            {[0.2, 0.35, 0.65, 0.8].map((pos, i) => (
              <motion.div
                key={`lock-${i}`}
                className="absolute"
                style={{
                  left: '50%',
                  top: `${pos * 100}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 2, 1], opacity: [0, 0.9, 0] }}
                transition={{
                  duration: 0.5,
                  delay: 2.8 + i * 0.12,
                  ease: 'easeOut',
                }}
              >
                <div
                  className="w-4 h-4 rounded-full"
                  style={{
                    background: 'radial-gradient(circle, rgba(0,229,255,0.6), transparent 70%)',
                  }}
                />
              </motion.div>
            ))}
          </>
        )}

        {/* ── Lock seal shockwave ── */}
        <motion.div
          className="absolute"
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 2.5, 3.5],
            opacity: [0, 0.6, 0],
          }}
          transition={{ duration: 0.9, delay: 2.9, ease: EASE_SMOOTH }}
        >
          <div
            className="w-32 h-32 rounded-full border border-cyan-400/20"
            style={{ boxShadow: '0 0 30px rgba(0,229,255,0.15)' }}
          />
        </motion.div>

        {/* ── Secondary ring burst ── */}
        <motion.div
          className="absolute"
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 2, 4],
            opacity: [0, 0.3, 0],
          }}
          transition={{ duration: 1.2, delay: 3.0, ease: 'easeOut' }}
        >
          <div
            className="w-40 h-40 rounded-full border border-purple-400/15"
            style={{ boxShadow: '0 0 40px rgba(168,85,247,0.1)' }}
          />
        </motion.div>

        {/* ── "封存完成" text ── */}
        <motion.div
          className="absolute mt-72"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 3.2, duration: 0.6, ease: EASE_SMOOTH }}
        >
          <p className="text-cyan-400/80 text-sm tracking-[0.3em]">封存完成</p>
        </motion.div>
      </div>
    </motion.div>
  )
}
