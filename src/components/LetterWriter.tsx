'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import GlassCard from './GlassCard'
import GlowButton from './GlowButton'
import SpaceDatePicker from './SpaceDatePicker'
import FallingBlossoms from './FallingBlossoms'
import type { CapsuleData } from '@/types'

interface LetterWriterProps {
  onSeal: (data: CapsuleData) => void
  onBack?: () => void
}

export default function LetterWriter({ onSeal, onBack }: LetterWriterProps) {
  const [email, setEmail] = useState('')
  const [letter, setLetter] = useState('')
  const [openDate, setOpenDate] = useState<Date | null>(null)
  const [emailError, setEmailError] = useState('')

  const validateEmail = (v: string) => {
    if (!v) return '请输入收件人邮箱'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return '邮箱格式不正确'
    return ''
  }

  const handleSeal = () => {
    const err = validateEmail(email)
    if (err) {
      setEmailError(err)
      return
    }
    if (!letter.trim()) return
    if (!openDate) return
    onSeal({ recipientEmail: email, letterContent: letter, openDate, sealedAt: null })
  }

  const inputClass =
    'w-full bg-white/[0.03] border border-white/[0.06] rounded-lg px-4 py-3 text-white/80 text-sm placeholder-white/20 outline-none focus:border-cyan-400/30 focus:shadow-[0_0_15px_rgba(0,229,255,0.08)] transition-all duration-300'

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center px-4 z-10 overflow-y-auto py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <FallingBlossoms />
      <motion.div
        className="w-full max-w-md"
        initial={{ y: 50, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <GlassCard className="p-6">
          <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 rounded-full bg-gradient-to-b from-cyan-400 to-purple-500" />
            <h2 className="text-white/80 text-lg font-semibold tracking-wide">
              撰写太空信
            </h2>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-white/30 text-xs tracking-wider mb-2 uppercase">
                收件人邮箱
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setEmailError('')
                }}
                placeholder="future-self@starfield.cosmos"
                className={inputClass}
              />
              {emailError && (
                <motion.p
                  className="text-red-400/70 text-xs mt-1.5"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {emailError}
                </motion.p>
              )}
            </div>

            <div>
              <label className="block text-white/30 text-xs tracking-wider mb-2 uppercase">
                信件内容
              </label>
              <textarea
                value={letter}
                onChange={(e) => setLetter(e.target.value)}
                placeholder="写给未来的话..."
                rows={6}
                className={`${inputClass} resize-none min-h-[140px]`}
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(transparent, transparent 27px, rgba(0,229,255,0.03) 28px)',
                  backgroundAttachment: 'local',
                  lineHeight: '28px',
                  paddingTop: '13px',
                }}
              />
            </div>

            <div>
              <label className="block text-white/30 text-xs tracking-wider mb-2 uppercase">
                开启时间
              </label>
              <SpaceDatePicker value={openDate} onChange={setOpenDate} />
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            {onBack && (
              <GlowButton onClick={onBack} color="#64748b">
                ← 返回
              </GlowButton>
            )}
            <GlowButton
              onClick={handleSeal}
              color="#a855f7"
              disabled={!email || !letter.trim() || !openDate}
            >
              封存胶囊
            </GlowButton>
          </div>
          </div>
         </GlassCard>
      </motion.div>
    </motion.div>
  )
}
