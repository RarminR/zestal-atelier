import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAtelierStore } from '../../store'
import { Card, Button } from '../ui'
import { detailOptions, accessoryOptions } from '../../data/step-options'
import type { DetailElement, AccessoryPreference } from '../../types'
import { StepLayout } from '../StepLayout'

export function Step5Details() {
  const { selections, setSelection, nextStep } = useAtelierStore((state) => ({
    selections: state.selections,
    setSelection: state.setSelection,
    nextStep: state.nextStep,
  }))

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
              className="text-3xl text-center mb-8"
              style={{
                fontFamily: 'var(--font-heading)',
                color: 'var(--color-white)',
                lineHeight: 1.3,
              }}
            >
              Ce detalii te fascineaz&#259;?
            </h2>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 max-w-3xl w-full">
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
                >
                  <Card
                    selected={selectedDetails.includes(option.value)}
                    onClick={() => handleDetailSelect(option.value)}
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
                disabled={selectedDetails.length === 0}
                onClick={() => setSubStep('accessories')}
              >
                Continu&#259;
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
              className="text-3xl text-center mb-8"
              style={{
                fontFamily: 'var(--font-heading)',
                color: 'var(--color-white)',
                lineHeight: 1.3,
              }}
            >
              Ce accesorii completeaz&#259; look-ul?
            </h2>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 max-w-3xl w-full">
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
                >
                  <Card
                    selected={selectedAccessory === option.value}
                    onClick={() => handleAccessorySelect(option.value)}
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
                disabled={!selectedAccessory}
                onClick={nextStep}
              >
                Continu&#259;
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </StepLayout>
  )
}
