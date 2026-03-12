import { motion } from 'framer-motion'
import { useAtelierStore } from '../../store'
import { Card, Button } from '../ui'
import { silhouetteOptions } from '../../data/step-options'
import type { Silhouette } from '../../types'
import { StepLayout } from '../StepLayout'

export function Step3Silhouette() {
  const { selections, setSelection, nextStep } = useAtelierStore((state) => ({
    selections: state.selections,
    setSelection: state.setSelection,
    nextStep: state.nextStep,
  }))

  const selected = selections.silhouette_preference

  const handleSelect = (value: Silhouette) => {
    setSelection('silhouette_preference', selected === value ? undefined : value)
  }

  return (
    <StepLayout stepNumber={3}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' as const }}
        className="flex flex-col items-center w-full"
      >
        <h2
          className="text-3xl text-center mb-8"
          style={{
            fontFamily: 'var(--font-heading)',
            color: 'var(--color-white)',
            lineHeight: 1.3,
          }}
        >
          Ce siluet&#259; te face s&#259; te sim&#539;i regin&#259;?
        </h2>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 max-w-3xl w-full">
          {silhouetteOptions.map((option, index) => (
            <motion.div
              key={option.value}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: index * 0.06,
                ease: 'easeOut' as const,
              }}
            >
              <Card
                selected={selected === option.value}
                onClick={() => handleSelect(option.value)}
                className="p-4 bg-white/[0.04] hover:bg-white/[0.08]"
              >
                <p
                  className="text-sm font-medium mb-1"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--color-white)',
                    fontSize: '1.05rem',
                  }}
                >
                  {option.label}
                </p>
                {option.description && (
                  <p
                    className="text-xs leading-relaxed"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: 'rgba(255, 255, 255, 0.5)',
                    }}
                  >
                    {option.description}
                  </p>
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <Button
            variant="primary"
            size="lg"
            disabled={!selected}
            onClick={nextStep}
          >
            Continu&#259;
          </Button>
        </div>
      </motion.div>
    </StepLayout>
  )
}
