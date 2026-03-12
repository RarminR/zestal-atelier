import { motion } from 'framer-motion'

interface ProgressBarProps {
  currentStep: number
  totalSteps: number
}

export function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const progress = (currentStep / totalSteps) * 100
  const progressValue = Math.round(progress)

  return (
    <div
      role="progressbar"
      aria-valuenow={progressValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Progress: Step ${currentStep} of ${totalSteps}`}
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'rgba(0, 0, 0, 0.08)',
        zIndex: 50,
      }}
    >
      <motion.div
        style={{
          height: '100%',
          background: 'var(--color-mint)',
        }}
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.4, ease: 'easeInOut' as const }}
      />
    </div>
  )
}
