'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import GlassCard from './GlassCard'
import GlowButton from './GlowButton'
import { playSound } from '@/lib/soundEngine'
import type { CapsuleData } from '@/types'

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const

interface LetterRevealProps {
  capsule: CapsuleData
  onReset: () => void
  onBack?: () => void
}

export default function LetterReveal({ capsule, onReset, onBack }: LetterRevealProps) {
  const playedRef = useRef(false)
  if (!playedRef.current) {
    playedRef.current = true
    playSound('letterReveal')
  }

  const dateStr = capsule.sealedAt
    ? `${capsule.sealedAt.getFullYear()}.${String(capsule.sealedAt.getMonth() + 1).padStart(2, '0')}.${String(capsule.sealedAt.getDate()).padStart(2, '0')}`
    : '--'

  const targetDateStr = capsule.openDate
    ? `${capsule.openDate.getFullYear()}.${String(capsule.openDate.getMonth() + 1).padStart(2, '0')}.${String(capsule.openDate.getDate()).padStart(2, '0')}`
    : '--'

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center px-4 z-10 overflow-y-auto py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Residual capsule glow */}
      <motion.div
        className="absolute"
        initial={{ opacity: 0.4, scale: 1 }}
        animate={{ opacity: 0, scale: 2 }}
        transition={{ duration: 2.0, ease: 'easeOut' }}
      >
        <div
          className="w-32 h-32 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0,229,255,0.2), rgba(168,85,247,0.1), transparent 70%)',
            filter: 'blur(10px)',
          }}
        />
      </motion.div>

      <motion.div
        className="w-full max-w-md"
        initial={{ y: 60, opacity: 0, scale: 0.85 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: EASE_SMOOTH }}
      >
        <GlassCard className="p-6">
          {/* Header */}
          <motion.div
            className="flex items-center gap-3 mb-1"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6, ease: EASE_SMOOTH }}
          >
            <div className="w-1 h-6 rounded-full bg-gradient-to-b from-purple-400 to-cyan-400" />
            <h2 className="text-white/80 text-lg font-semibold tracking-wide">
              时空信件
            </h2>
          </motion.div>

          <motion.div
            className="flex items-center gap-2 mb-6 ml-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <span className="text-white/20 text-xs">封存于</span>
            <span className="text-cyan-400/40 text-xs font-mono">{dateStr}</span>
            <span className="text-white/10 text-xs">→</span>
            <span className="text-white/20 text-xs">送达</span>
            <span className="text-purple-400/40 text-xs font-mono">{targetDateStr}</span>
          </motion.div>

          {/* Divider */}
          <motion.div
            className="w-full h-px mb-5"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)',
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.9, duration: 0.6, ease: EASE_SMOOTH }}
          />

          {/* Letter content - slow reveal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1.0, ease: EASE_SMOOTH }}
          >
            <div
              className="rounded-lg p-5 min-h-[160px] relative overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              {/* Reveal sweep glow */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.06), rgba(168,85,247,0.04), transparent)',
                }}
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ delay: 1.3, duration: 1.5, ease: 'easeInOut' }}
              />

              <motion.p
                className="text-white/70 text-sm leading-[1.8] whitespace-pre-wrap relative z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0, 1] }}
                transition={{ delay: 1.2, duration: 1.5, times: [0, 0.3, 1] }}
              >
                {capsule.letterContent}
              </motion.p>
            </div>
          </motion.div>

          {/* Decorative bottom */}
          <motion.div
            className="flex justify-center mt-6 mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
          >
            <div className="flex gap-1.5">
              <div className="w-1 h-1 rounded-full bg-cyan-400/30" />
              <div className="w-1 h-1 rounded-full bg-purple-400/30" />
              <div className="w-1 h-1 rounded-full bg-cyan-400/30" />
            </div>
          </motion.div>

          {/* Recipient info */}
          <motion.div
            className="text-center mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.0 }}
          >
            <p className="text-white/15 text-xs">
              送达: {capsule.recipientEmail}
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div
            className="flex items-center justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
          >
            {onBack && (
              <GlowButton onClick={onBack} color="#64748b">
                ← 返回
              </GlowButton>
            )}
            <GlowButton onClick={onReset} color="#a855f7">
              再造一颗胶囊
            </GlowButton>
          </motion.div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}
