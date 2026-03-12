import type { ReactNode } from 'react'
import { useAtelierStore } from '../store'
import { Button } from './ui/Button'
import { ProgressBar } from './ProgressBar'

interface StepLayoutProps {
  children: ReactNode
  stepNumber: number
  totalSteps?: number
  showBack?: boolean
}

export function StepLayout({
  children,
  stepNumber,
  totalSteps = 6,
  showBack = true,
}: StepLayoutProps) {
  const prevStep = useAtelierStore((state) => state.prevStep)

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'var(--color-black)' }}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between"
        style={{ padding: '24px 32px' }}
      >
        {showBack ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={prevStep}
            className="!text-white/50 hover:!text-white/80 hover:!border-white/20"
          >
            ← Înapoi
          </Button>
        ) : (
          <div />
        )}

        <span
          className="text-xs tracking-[0.3em] uppercase"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'rgba(255, 255, 255, 0.5)',
          }}
        >
          Pasul {stepNumber} din {totalSteps}
        </span>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {children}
      </div>

      {/* Progress bar */}
      <ProgressBar currentStep={stepNumber} totalSteps={totalSteps} />
    </div>
  )
}
