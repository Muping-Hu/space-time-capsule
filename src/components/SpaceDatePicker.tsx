'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface SpaceDatePickerProps {
  value: Date | null
  onChange: (date: Date) => void
}

const MONTHS = [
  '一月', '二月', '三月', '四月', '五月', '六月',
  '七月', '八月', '九月', '十月', '十一月', '十二月',
]

export default function SpaceDatePicker({ value, onChange }: SpaceDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState<'year' | 'month' | 'day'>('year')
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear() + 1)
  const [selectedMonth, setSelectedMonth] = useState(0)

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 21 }, (_, i) => currentYear + i)
  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate()
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  const pickYear = (y: number) => {
    setSelectedYear(y)
    setStep('month')
  }

  const pickMonth = (m: number) => {
    setSelectedMonth(m)
    setStep('day')
  }

  const pickDay = (d: number) => {
    onChange(new Date(selectedYear, selectedMonth, d))
    setIsOpen(false)
    setStep('year')
  }

  const formatDisplay = () => {
    if (!value) return '选择日期'
    return `${value.getFullYear()}.${String(value.getMonth() + 1).padStart(2, '0')}.${String(value.getDate()).padStart(2, '0')}`
  }

  const gridItem = 'w-full aspect-square rounded-lg flex items-center justify-center text-xs cursor-pointer transition-all duration-200'

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(true)}
        className="w-full bg-white/[0.03] border border-white/[0.06] rounded-lg px-4 py-3 text-left text-sm outline-none focus:border-cyan-400/30 transition-all duration-300 cursor-pointer"
      >
        <span className={value ? 'text-white/80' : 'text-white/20'}>
          {formatDisplay()}
        </span>
        <span className="float-right text-white/20">⟐</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setIsOpen(false)
              setStep('year')
            }}
          >
            <motion.div
              className="w-full max-w-xs rounded-2xl overflow-hidden border border-white/[0.08]"
              style={{
                background:
                  'linear-gradient(135deg, rgba(8,15,30,0.95) 0%, rgba(15,10,30,0.95) 100%)',
                boxShadow:
                  '0 0 60px rgba(0,229,255,0.08), 0 0 120px rgba(168,85,247,0.05)',
              }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-4 border-b border-white/[0.05]">
                <div className="flex items-center justify-between">
                  <span className="text-white/50 text-xs tracking-widest uppercase">
                    {step === 'year' ? '选择年份' : step === 'month' ? '选择月份' : '选择日期'}
                  </span>
                  <span className="text-cyan-400/60 text-xs font-mono">
                    {step === 'month' ? `${selectedYear}` : step === 'day' ? `${selectedYear}.${String(selectedMonth + 1).padStart(2, '0')}` : ''}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <AnimatePresence mode="wait">
                  {step === 'year' && (
                    <motion.div
                      key="year"
                      className="grid grid-cols-3 gap-2 max-h-[240px] overflow-y-auto"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 20, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {years.map((y) => (
                        <button
                          key={y}
                          onClick={() => pickYear(y)}
                          className={`${gridItem} text-white/60 hover:bg-cyan-400/10 hover:text-cyan-400 border border-transparent hover:border-cyan-400/20`}
                        >
                          {y}
                        </button>
                      ))}
                    </motion.div>
                  )}

                  {step === 'month' && (
                    <motion.div
                      key="month"
                      className="grid grid-cols-3 gap-2"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 20, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {MONTHS.map((m, i) => (
                        <button
                          key={i}
                          onClick={() => pickMonth(i)}
                          className={`${gridItem} text-white/60 hover:bg-purple-400/10 hover:text-purple-400 border border-transparent hover:border-purple-400/20`}
                        >
                          {m}
                        </button>
                      ))}
                    </motion.div>
                  )}

                  {step === 'day' && (
                    <motion.div
                      key="day"
                      className="grid grid-cols-7 gap-1.5 max-h-[240px] overflow-y-auto"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 20, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {days.map((d) => (
                        <button
                          key={d}
                          onClick={() => pickDay(d)}
                          className={`${gridItem} text-white/60 hover:bg-cyan-400/10 hover:text-cyan-400 border border-transparent hover:border-cyan-400/20 text-[11px]`}
                        >
                          {d}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
