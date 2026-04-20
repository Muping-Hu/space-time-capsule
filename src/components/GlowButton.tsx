'use client'

import { motion } from 'framer-motion'
import { playSound } from '@/lib/soundEngine'

interface GlowButtonProps {
  children: React.ReactNode
  onClick?: () => void
  color?: string
  disabled?: boolean
  className?: string
}

export default function GlowButton({
  children,
  onClick,
  color = '#00e5ff',
  disabled = false,
  className = '',
}: GlowButtonProps) {
  return (
    <motion.button
      onClick={() => {
        playSound('click')
        onClick?.()
      }}
      onMouseEnter={() => playSound('hover')}
      disabled={disabled}
      className={`
        relative px-8 py-4 rounded-full font-semibold text-sm tracking-widest uppercase
        bg-transparent border cursor-pointer
        disabled:opacity-40 disabled:cursor-not-allowed
        ${className}
      `}
      style={{
        borderColor: color,
        color: color,
        boxShadow: `0 0 15px ${color}40, inset 0 0 15px ${color}10`,
      }}
      whileHover={
        disabled
          ? {}
          : {
              boxShadow: `0 0 30px ${color}80, 0 0 60px ${color}40, inset 0 0 30px ${color}20`,
              scale: 1.04,
            }
      }
      whileTap={disabled ? {} : { scale: 0.97 }}
      animate={
        disabled
          ? {}
          : {
              boxShadow: [
                `0 0 15px ${color}40, inset 0 0 15px ${color}10`,
                `0 0 25px ${color}60, 0 0 50px ${color}30, inset 0 0 20px ${color}15`,
                `0 0 15px ${color}40, inset 0 0 15px ${color}10`,
              ],
            }
      }
      transition={{
        boxShadow: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        scale: { duration: 0.15 },
      }}
    >
      {children}
    </motion.button>
  )
}
