import { motion } from 'framer-motion'
import { useAtelierStore } from '../../store'
import { Card, Button } from '../ui'
import { styleMoodOptions } from '../../data/step-options'
import type { StyleMood } from '../../types'
import { StepLayout } from '../StepLayout'

export function Step2StyleMood() {
  const selections = useAtelierStore((s) => s.selections)
  const setSelection = useAtelierStore((s) => s.setSelection)
  const nextStep = useAtelierStore((s) => s.nextStep)

  const primarySelected = selections.style_primary
  const secondarySelected = selections.style_secondary

  const handleSelect = (value: StyleMood) => {
    if (value === primarySelected) {
      setSelection('style_primary', undefined)
    } else if (value === secondarySelected) {
      setSelection('style_secondary', undefined)
    } else if (!primarySelected) {
      setSelection('style_primary', value)
    } else if (!secondarySelected) {
      setSelection('style_secondary', value)
    }
  }

  const isSelected = (value: StyleMood) =>
    value === primarySelected || value === secondarySelected

  return (
    <StepLayout stepNumber={2}>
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
          Ce energie vrei să transmită ținuta ta?
        </h2>

        <p
          className="text-sm text-center mb-1"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'rgba(0, 0, 0, 0.5)',
          }}
        >
          Alege stilurile care te reprezintă cel mai bine.
          <br />
          Poți selecta maximum două opțiuni.
        </p>

        <p
          className="text-xs text-center mb-6 md:mb-8"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'rgba(0, 0, 0, 0.35)',
          }}
        >
          Prima selecție → stil principal · A doua selecție → stil secundar
        </p>

        <div className="grid grid-cols-2 gap-3 md:gap-4 md:grid-cols-3 max-w-3xl w-full">
          {styleMoodOptions.map((option, index) => (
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
                role="checkbox"
                selected={isSelected(option.value)}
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

        <p
          className="text-xs text-center mt-4 mb-4"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'rgba(0, 0, 0, 0.35)',
            fontStyle: 'italic',
          }}
        >
          Selecțiile tale ne ajută să rafinăm direcția stilistică.
        </p>

        <div className="mt-2 md:mt-4 w-full md:w-auto">
          <Button
            variant="primary"
            size="lg"
            className="w-full md:w-auto"
            disabled={!primarySelected && !secondarySelected}
            onClick={nextStep}
          >
            Continuă
          </Button>
        </div>
      </motion.div>
    </StepLayout>
  )
}
