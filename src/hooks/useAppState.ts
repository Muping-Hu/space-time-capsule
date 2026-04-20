import { useState, useCallback } from 'react'
import type { AppPhase, CapsuleData } from '@/types'

const initialCapsule: CapsuleData = {
  recipientEmail: '',
  letterContent: '',
  openDate: null,
  sealedAt: null,
}

const previousPhase: Record<AppPhase, AppPhase | null> = {
  landing: null,
  writing: 'landing',
  sealing: null,
  launching: null,
  countdown: 'writing',
  returning: null,
  opening: 'countdown',
}

export function useAppState() {
  const [phase, setPhase] = useState<AppPhase>('landing')
  const [capsule, setCapsule] = useState<CapsuleData>(initialCapsule)

  const startWriting = useCallback(() => setPhase('writing'), [])

  const sealCapsule = useCallback((data: CapsuleData) => {
    setCapsule({ ...data, sealedAt: new Date() })
    setPhase('sealing')
  }, [])

  const finishSealing = useCallback(() => setPhase('launching'), [])
  const finishLaunching = useCallback(() => setPhase('countdown'), [])
  const startReturning = useCallback(() => setPhase('returning'), [])
  const finishReturning = useCallback(() => setPhase('opening'), [])

  const goBack = useCallback(() => {
    const prev = previousPhase[phase]
    if (prev) setPhase(prev)
  }, [phase])

  const resetAll = useCallback(() => {
    setCapsule(initialCapsule)
    setPhase('landing')
  }, [])

  const canGoBack = previousPhase[phase] !== null

  return {
    phase,
    capsule,
    canGoBack,
    startWriting,
    sealCapsule,
    finishSealing,
    finishLaunching,
    startReturning,
    finishReturning,
    goBack,
    resetAll,
  }
}
