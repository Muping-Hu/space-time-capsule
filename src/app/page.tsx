'use client'

import { AnimatePresence } from 'framer-motion'
import StarField from '@/components/StarField'
import LandingPage from '@/components/LandingPage'
import LetterWriter from '@/components/LetterWriter'
import CapsuleSeal from '@/components/CapsuleSeal'
import CapsuleLaunch from '@/components/CapsuleLaunch'
import CountdownDashboard from '@/components/CountdownDashboard'
import CapsuleReturn from '@/components/CapsuleReturn'
import LetterReveal from '@/components/LetterReveal'
import { useAppState } from '@/hooks/useAppState'

export default function Home() {
  const {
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
  } = useAppState()

  return (
    <main className="relative min-h-dvh overflow-hidden">
      <StarField />

      <AnimatePresence mode="wait">
        {phase === 'landing' && (
          <LandingPage key="landing" onStart={startWriting} />
        )}

        {phase === 'writing' && (
          <LetterWriter
            key="writing"
            onSeal={sealCapsule}
            onBack={canGoBack ? goBack : undefined}
          />
        )}

        {phase === 'sealing' && (
          <CapsuleSeal
            key="sealing"
            letterContent={capsule.letterContent}
            onFinish={finishSealing}
          />
        )}

        {phase === 'launching' && (
          <CapsuleLaunch
            key="launching"
            onFinish={finishLaunching}
          />
        )}

        {phase === 'countdown' && (
          <CountdownDashboard
            key="countdown"
            capsule={capsule}
            onTimeUp={startReturning}
            onBack={goBack}
          />
        )}

        {phase === 'returning' && (
          <CapsuleReturn
            key="returning"
            capsule={capsule}
            onFinish={finishReturning}
          />
        )}

        {phase === 'opening' && (
          <LetterReveal
            key="opening"
            capsule={capsule}
            onReset={resetAll}
            onBack={goBack}
          />
        )}
      </AnimatePresence>
    </main>
  )
}
