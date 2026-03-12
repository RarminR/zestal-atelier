import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAtelierStore } from '../../store'
import { Card, Button } from '../ui'
import { detailOptions, accessoryOptions } from '../../data/step-options'
import type { DetailElement, AccessoryPreference } from '../../types'
import { StepLayout } from '../StepLayout'

export function Step5Details() {
  const selections = useAtelierStore((s) => s.selections)
  const setSelection = useAtelierStore((s) => s.setSelection)
  const nextStep = useAtelierStore((s) => s.nextStep)

  const [subStep, setSubStep] = useState<'details' | 'accessories'>('details')

  const selectedDetails = selections.detail_elements ?? []

  const handleDetailSelect = (value: DetailElement) => {
    const newArray = selectedDetails.includes(value)
      ? selectedDetails.filter((v) => v !== value)
      : [...selectedDetails, value]
    setSelection('detail_elements', newArray)
  }

  const selectedAccessory = (selections.accessory_preferences ?? [])[0] as AccessoryPreference | undefined

  const handleAccessorySelect = (value: AccessoryPreference) => {
    setSelection('accessory_preferences', selectedAccessory === value ? [] : [value])
  }

  return (
    <StepLayout stepNumber={5}>
      <AnimatePresence mode="wait">
        {subStep === 'details' && (
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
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
              Care sunt elementele de detaliu cu care rezonezi cel mai bine?
            </h2>

            <p
              className="text-sm text-center mb-6 md:mb-8"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'rgba(0, 0, 0, 0.5)',
              }}
            >
              Piesele Zestal sunt definite prin detalii distinctive. Alege elementele care te atrag cel mai mult.
            </p>

            <div className="grid grid-cols-2 gap-3 md:gap-4 md:grid-cols-3 max-w-3xl w-full">
              {detailOptions.map((option, index) => (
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
                    selected={selectedDetails.includes(option.value)}
                    ariaLabel={option.label}
                    onClick={() => handleDetailSelect(option.value)}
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
                className="w-full md:w-auto"
                disabled={selectedDetails.length === 0}
                onClick={() => setSubStep('accessories')}
              >
                Continuă
              </Button>
            </div>
          </motion.div>
        )}

        {subStep === 'accessories' && (
          <motion.div
            key="accessories"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
            className="flex flex-col items-center w-full"
          >
            <h2
              className="text-2xl md:text-3xl text-center mb-6 md:mb-8"
              style={{
                fontFamily: 'var(--font-heading)',
                color: 'var(--color-black)',
                lineHeight: 1.3,
              }}
            >
              Ai vrea să incluzi și accesorii în stylingul tău?
            </h2>

            <div className="grid grid-cols-2 gap-3 md:gap-4 md:grid-cols-4 max-w-3xl w-full">
              {accessoryOptions.map((option, index) => (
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
                    selected={selectedAccessory === option.value}
                    ariaLabel={option.label}
                    onClick={() => handleAccessorySelect(option.value)}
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
                className="w-full md:w-auto"
                disabled={!selectedAccessory}
                onClick={nextStep}
              >
                Continuă
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </StepLayout>
  )
}
