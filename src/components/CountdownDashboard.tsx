'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GlowButton from './GlowButton'
import type { CapsuleData } from '@/types'

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const

interface CountdownDashboardProps {
  capsule: CapsuleData
  onTimeUp: () => void
  onBack?: () => void
}

export default function CountdownDashboard({
  capsule,
  onTimeUp,
  onBack,
}: CountdownDashboardProps) {
  const [now, setNow] = useState(Date.now())
  const [accelerated, setAccelerated] = useState(false)
  const [accelTime, setAccelTime] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(interval)
  }, [])

  const targetTime = capsule.openDate?.getTime() ?? 0
  const diff = Math.max(0, targetTime - now - (accelerated ? accelTime : 0))

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  useEffect(() => {
    if (diff === 0) onTimeUp()
  }, [diff, onTimeUp])

  const handleAccelerate = useCallback(() => {
    if (!accelerated) {
      setAccelerated(true)
      setAccelTime(diff)
    } else {
      setAccelTime((prev) => Math.max(0, prev - 1000 * 60 * 60 * 24 * 30))
    }
  }, [accelerated, diff])

  const dateStr = capsule.openDate
    ? `${capsule.openDate.getFullYear()}.${String(capsule.openDate.getMonth() + 1).padStart(2, '0')}.${String(capsule.openDate.getDate()).padStart(2, '0')}`
    : '--'

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center px-6 z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8, ease: EASE_SMOOTH }}
    >
      <motion.div
        className="flex flex-col items-center gap-8"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.9, ease: EASE_SMOOTH }}
      >
        {/* Mini capsule pulse */}
        <motion.div
          className="relative"
          animate={{
            boxShadow: [
              '0 0 20px rgba(0,229,255,0.1), 0 0 40px rgba(168,85,247,0.05)',
              '0 0 35px rgba(0,229,255,0.2), 0 0 70px rgba(168,85,247,0.1)',
              '0 0 20px rgba(0,229,255,0.1), 0 0 40px rgba(168,85,247,0.05)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div
            className="w-8 h-14 rounded-xl"
            style={{
              background: 'linear-gradient(180deg, #1e2d4a, #0f1a2e)',
              border: '1px solid rgba(0,229,255,0.2)',
            }}
          />
        </motion.div>

        <div className="text-center">
          <p className="text-white/30 text-xs tracking-[0.3em] uppercase mb-1">
            目标坐标
          </p>
          <p className="text-cyan-400/60 font-mono text-lg">{dateStr}</p>
        </div>

        <div className="flex items-center gap-3">
          <AnimatePresence>
            {[
              { val: days, label: '天' },
              { val: hours, label: '时' },
              { val: minutes, label: '分' },
              { val: seconds, label: '秒' },
            ].map((unit, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center gap-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.5, ease: EASE_SMOOTH }}
              >
                <div
                  className="w-16 h-16 flex items-center justify-center rounded-xl border border-white/[0.06]"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0,229,255,0.03), rgba(168,85,247,0.03))',
                    boxShadow: '0 0 20px rgba(0,229,255,0.05)',
                  }}
                >
                  <span className="text-4xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-b from-cyan-400 to-purple-400">
                    {String(unit.val).padStart(2, '0')}
                  </span>
                </div>
                <span className="text-white/20 text-[10px] tracking-wider">
                  {unit.label}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="w-64 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />

        <div className="text-center text-white/20 text-xs space-y-1">
          <p>收件人: {capsule.recipientEmail}</p>
          <motion.p
            className="text-white/10"
            animate={{ opacity: [0.1, 0.25, 0.1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            胶囊正在星际间漂流...
          </motion.p>
        </div>

        <div className="flex items-center gap-4">
          {onBack && (
            <GlowButton onClick={onBack} color="#64748b">
              ← 返回
            </GlowButton>
          )}
          <GlowButton onClick={handleAccelerate} color="#f59e0b">
            ⚡ 一键加速时间
          </GlowButton>
        </div>
      </motion.div>
    </motion.div>
  )
}
