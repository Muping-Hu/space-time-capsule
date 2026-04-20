'use client'

import { motion } from 'framer-motion'

interface BackButtonProps {
  onClick: () => void
  label?: string
}

export default function BackButton({ onClick, label = '返回上一步' }: BackButtonProps) {
  return (
    <div className="fixed inset-x-0 top-6 flex justify-center z-50 pointer-events-none">
      <motion.button
        onClick={onClick}
        className="
          pointer-events-auto
          px-6 py-3 rounded-full
          border border-cyan-400/40
          text-cyan-400 text-xs tracking-[0.2em] uppercase
          cursor-pointer
          backdrop-blur-md
        "
        style={{
          background: 'linear-gradient(135deg, rgba(0,229,255,0.08), rgba(168,85,247,0.06))',
          boxShadow:
            '0 0 20px rgba(0,229,255,0.15), 0 0 40px rgba(0,229,255,0.08), inset 0 0 12px rgba(0,229,255,0.06)',
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: 1,
          y: 0,
          boxShadow: [
            '0 0 20px rgba(0,229,255,0.15), 0 0 40px rgba(0,229,255,0.08), inset 0 0 12px rgba(0,229,255,0.06)',
            '0 0 30px rgba(0,229,255,0.25), 0 0 60px rgba(0,229,255,0.12), inset 0 0 20px rgba(0,229,255,0.1)',
            '0 0 20px rgba(0,229,255,0.15), 0 0 40px rgba(0,229,255,0.08), inset 0 0 12px rgba(0,229,255,0.06)',
          ],
        }}
        transition={{
          opacity: { delay: 0.6, duration: 0.5 },
          y: { delay: 0.6, duration: 0.5, ease: 'easeOut' },
          boxShadow: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        whileHover={{
          scale: 1.06,
          boxShadow: '0 0 40px rgba(0,229,255,0.4), 0 0 80px rgba(0,229,255,0.15), inset 0 0 25px rgba(0,229,255,0.12)',
        }}
        whileTap={{ scale: 0.96 }}
      >
        <span className="flex items-center gap-2">
          <svg
            viewBox="0 0 24 24"
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M15 19l-7-7 7-7" />
          </svg>
          {label}
        </span>
      </motion.button>
    </div>
  )
}
