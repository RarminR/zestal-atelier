import { motion } from 'framer-motion'
import { useAtelierStore } from '../../store'
import { Card, Button } from '../ui'
import { occasionOptions } from '../../data/step-options'
import type { EventType } from '../../types'
import { StepLayout } from '../StepLayout'

export function Step1Occasion() {
  const selections = useAtelierStore((s) => s.selections)
  const setSelection = useAtelierStore((s) => s.setSelection)
  const nextStep = useAtelierStore((s) => s.nextStep)

  const selected = selections.event_type

  const handleSelect = (value: EventType) => {
    setSelection('event_type', selected === value ? undefined : value)
  }

  return (
    <StepLayout stepNumber={1}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' as const }}
        className="flex flex-col items-center w-full"
      >
        <h2
          className="text-2xl md:text-3xl text-center mb-2"
          style={{
            fontFamily: 'var(--font-heading)',
            color: 'var(--color-black)',
            lineHeight: 1.3,
          }}
        >
          Unde va avea loc momentul tău Zestal?
        </h2>

        <p
          className="text-sm text-center mb-6 md:mb-8"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'rgba(0, 0, 0, 0.5)',
          }}
        >
          Alege contextul care reflectă cel mai bine evenimentul pentru care te pregătești.
        </p>

        <div className="grid grid-cols-2 gap-3 md:gap-4 md:grid-cols-4 max-w-3xl w-full">
          {occasionOptions.map((option, index) => (
            <motion.div
                          key={option.value}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.35,
                            delay: index * 0.06,
                            ease: 'easeOut' as const,
                          }}
                          className="h-full"
                        >
              <Card
                role="radio"
                selected={selected === option.value}
                ariaLabel={option.label}
                onClick={() => handleSelect(option.value)}
                className="p-4 bg-black/[0.03] hover:bg-black/[0.06]"
              >
                <p
                  className="text-sm font-medium mb-1"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--color-black)',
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
                      color: 'rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    {option.description}
                  </p>
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 md:mt-10 w-full md:w-auto">
          <Button
            variant="primary"
            size="lg"
            disabled={!selected}
            onClick={nextStep}
            className="w-full md:w-auto"
          >
            Continuă
          </Button>
        </div>
      </motion.div>
    </StepLayout>
  )
}
