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
  const prevStep = useAtelierStore((s) => s.prevStep)

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'var(--color-white, #fff)' }}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-4 py-4 md:px-8 md:py-6"
      >
        {showBack ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={prevStep}
            className="!text-black/40 hover:!text-black/70 hover:!border-black/15"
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
            color: 'rgba(0, 0, 0, 0.4)',
          }}
        >
          Pasul {stepNumber} din {totalSteps}
        </span>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-6">
        {children}
      </div>

      {/* Progress bar */}
      <ProgressBar currentStep={stepNumber} totalSteps={totalSteps} />
    </div>
  )
}
