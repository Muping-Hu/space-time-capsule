'use client'

import { motion } from 'framer-motion'
import GlowButton from './GlowButton'
import { initAudio } from '@/lib/soundEngine'

export default function LandingPage({ onStart }: { onStart: () => void }) {
  const handleStart = () => {
    initAudio()
    onStart()
  }

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center px-6 z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="flex flex-col items-center gap-12"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
      >
        <motion.div
          className="w-20 h-20 rounded-full border-2 border-cyan-400/50 flex items-center justify-center"
          style={{
            boxShadow: '0 0 40px rgba(0,229,255,0.15), inset 0 0 20px rgba(0,229,255,0.08)',
          }}
          animate={{
            boxShadow: [
              '0 0 40px rgba(0,229,255,0.15), inset 0 0 20px rgba(0,229,255,0.08)',
              '0 0 60px rgba(0,229,255,0.25), inset 0 0 30px rgba(0,229,255,0.12)',
              '0 0 40px rgba(0,229,255,0.15), inset 0 0 20px rgba(0,229,255,0.08)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 24 24" className="w-10 h-10 text-cyan-400" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </motion.div>

        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-white/90 mb-3">
            Space Time Capsule
          </h1>
          <p className="text-white/40 text-sm tracking-wider max-w-xs mx-auto leading-relaxed">
            将你的思念封存于时间胶囊
            <br />
            送往未来的星辰深处
          </p>
        </div>

        <GlowButton onClick={handleStart} color="#00e5ff">
          初始化时间胶囊
        </GlowButton>

        <motion.p
          className="text-white/20 text-xs tracking-wider"
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          ▾ 按下开始你的时空旅程 ▾
        </motion.p>
      </motion.div>
    </motion.div>
  )
}
