'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { playSound } from '@/lib/soundEngine'
import type { CapsuleData } from '@/types'

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const
const EASE_BRAKE = [0.12, 0.8, 0.3, 1] as const

interface CapsuleReturnProps {
  capsule: CapsuleData
  onFinish: () => void
}

export default function CapsuleReturn({ capsule, onFinish }: CapsuleReturnProps) {
  const [arrived, setArrived] = useState(false)
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    playSound('returnSonic')
    const t1 = setTimeout(() => {
      setArrived(true)
      playSound('doorUnlock')
    }, 2200)
    const t2 = setTimeout(() => {
      setOpened(true)
      playSound('haloBurst')
    }, 3200)
    const t3 = setTimeout(onFinish, 4500)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onFinish])

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* ── Distant star blink ── */}
      <motion.div
        className="absolute"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.4, 1, 0.6] }}
        transition={{ duration: 1.2, times: [0, 0.3, 0.7, 1] }}
      >
        <div
          className="w-2 h-2 rounded-full"
          style={{
            background: '#fff',
            boxShadow: '0 0 10px #00e5ff, 0 0 25px rgba(0,229,255,0.5)',
          }}
        />
      </motion.div>

      {/* ── Incoming streak trail ── */}
      <motion.div
        className="absolute"
        initial={{ y: -600, opacity: 0 }}
        animate={{ y: [-600, -100], opacity: [0, 0.6] }}
        transition={{ duration: 1.0, ease: EASE_SMOOTH }}
      >
        <div
          className="w-1 h-48"
          style={{
            background: 'linear-gradient(180deg, transparent, rgba(0,229,255,0.4), rgba(168,85,247,0.3), rgba(255,255,255,0.5))',
            filter: 'blur(2px)',
          }}
        />
      </motion.div>

      {/* ── Capsule flyback ── */}
      <motion.div
        className="absolute"
        initial={{ scale: 0.015, y: -900, opacity: 0 }}
        animate={{
          scale: [0.015, 0.04, 0.12, 0.4, 0.75, 1.02, 1],
          y: [-900, -600, -350, -120, -20, 5, 0],
          opacity: [0, 0.4, 0.7, 0.9, 1, 1, 1],
        }}
        transition={{
          duration: 2.4,
          ease: EASE_BRAKE,
          times: [0, 0.1, 0.25, 0.5, 0.75, 0.92, 1],
        }}
      >
        {/* Re-entry atmospheric glow */}
        <motion.div
          className="absolute -top-24 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0.9, scaleY: 1.5 }}
          animate={{ opacity: 0, scaleY: 0.5 }}
          transition={{ duration: 2.0, delay: 1.5, ease: 'easeOut' }}
        >
          <div
            className="w-6 h-48"
            style={{
              background:
                'linear-gradient(180deg, transparent, rgba(0,229,255,0.5), rgba(168,85,247,0.3), rgba(255,255,255,0.4), transparent)',
              filter: 'blur(5px)',
            }}
          />
        </motion.div>

        {/* Capsule body */}
        <div
          className="w-28 h-48 rounded-[2rem] overflow-hidden relative"
          style={{
            background: 'linear-gradient(180deg, #1e2d4a, #0f1a2e, #14233d)',
            border: '1px solid rgba(0,229,255,0.2)',
            boxShadow:
              arrived
                ? '0 0 80px rgba(0,229,255,0.25), 0 0 160px rgba(168,85,247,0.12)'
                : '0 0 40px rgba(0,229,255,0.15)',
            transition: 'box-shadow 0.8s ease',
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

          {/* Vertical seam / door line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[35%] bottom-[35%] w-px">
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(180deg, transparent, rgba(0,229,255,0.2), rgba(168,85,247,0.3), rgba(0,229,255,0.2), transparent)',
              }}
            />
          </div>

          {/* Door opening - 3D flip */}
          <motion.div
            className="absolute top-[35%] left-0 right-0 h-[30%] overflow-hidden"
            style={{ perspective: 600 }}
          >
            {/* Left door */}
            <motion.div
              className="absolute inset-0 w-1/2"
              style={{
                background: 'linear-gradient(90deg, rgba(0,229,255,0.04), rgba(168,85,247,0.03))',
                borderRight: '1px solid rgba(0,229,255,0.08)',
                transformOrigin: 'left center',
              }}
              animate={
                opened
                  ? { rotateY: [0, 0, -75], opacity: [1, 1, 0.3] }
                  : {}
              }
              transition={{ duration: 1.0, delay: 0.2, ease: EASE_SMOOTH }}
            />
            {/* Right door */}
            <motion.div
              className="absolute inset-0 left-1/2 w-1/2"
              style={{
                background: 'linear-gradient(270deg, rgba(0,229,255,0.04), rgba(168,85,247,0.03))',
                borderLeft: '1px solid rgba(0,229,255,0.08)',
                transformOrigin: 'right center',
              }}
              animate={
                opened
                  ? { rotateY: [0, 0, 75], opacity: [1, 1, 0.3] }
                  : {}
              }
              transition={{ duration: 1.0, delay: 0.2, ease: EASE_SMOOTH }}
            />
          </motion.div>

          {/* Interior glow visible when door opens */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(0,229,255,0.2), rgba(168,85,247,0.1), transparent 70%)',
            }}
            initial={{ opacity: 0 }}
            animate={opened ? { opacity: [0, 0, 1] } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          />
        </div>
      </motion.div>

      {/* ── Door unlock halo burst (multiple rings) ── */}
      {arrived && (
        <>
          {/* Primary burst */}
          <motion.div
            className="absolute"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 2.5, 4], opacity: [0, 0.7, 0] }}
            transition={{ duration: 1.2, delay: 0.0, ease: 'easeOut' }}
          >
            <div
              className="w-48 h-48 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(0,229,255,0.4), rgba(168,85,247,0.2), transparent 65%)',
                filter: 'blur(8px)',
              }}
            />
          </motion.div>

          {/* Ring 1 */}
          <motion.div
            className="absolute"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 3, 5], opacity: [0, 0.5, 0] }}
            transition={{ duration: 1.4, delay: 0.1, ease: 'easeOut' }}
          >
            <div
              className="w-24 h-24 rounded-full border-2 border-cyan-400/20"
              style={{ boxShadow: '0 0 40px rgba(0,229,255,0.2)' }}
            />
          </motion.div>

          {/* Ring 2 */}
          <motion.div
            className="absolute"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 4, 7], opacity: [0, 0.3, 0] }}
            transition={{ duration: 1.6, delay: 0.2, ease: 'easeOut' }}
          >
            <div
              className="w-16 h-16 rounded-full border border-purple-400/15"
              style={{ boxShadow: '0 0 30px rgba(168,85,247,0.15)' }}
            />
          </motion.div>
        </>
      )}

      {/* ── Sparkle particles ── */}
      {arrived &&
        [...Array(20)].map((_, i) => {
          const angle = (Math.PI * 2 * i) / 20
          const dist = 60 + Math.random() * 80
          const color = i % 3 === 0 ? '#00e5ff' : i % 3 === 1 ? '#a855f7' : '#fff'
          return (
            <motion.div
              key={`spark-${i}`}
              className="absolute rounded-full"
              style={{
                width: 2 + Math.random() * 2,
                height: 2 + Math.random() * 2,
                background: color,
                boxShadow: `0 0 8px ${color}`,
              }}
              initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
              animate={{
                opacity: [0, 1, 0.5, 0],
                scale: [0, 1.2, 0.8, 0],
                x: [0, Math.cos(angle) * dist * 0.5, Math.cos(angle) * dist],
                y: [0, Math.sin(angle) * dist * 0.5, Math.sin(angle) * dist],
              }}
              transition={{
                duration: 1.4,
                delay: 0.1 + Math.random() * 0.4,
                ease: 'easeOut',
                times: [0, 0.2, 0.6, 1],
              }}
            />
          )
        })}

      {/* ── Arrival text ── */}
      <motion.div
        className="absolute mt-80"
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 3.5, duration: 0.7, ease: EASE_SMOOTH }}
      >
        <p className="text-cyan-400/80 text-sm tracking-[0.3em]">胶囊已抵达</p>
      </motion.div>
    </motion.div>
  )
}
