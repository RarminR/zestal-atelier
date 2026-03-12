import { motion } from 'framer-motion'
import { useAtelierStore } from '../../store'
import { Card, Button } from '../ui'
import { customizationOptions, fittingOptions } from '../../data/step-options'
import type { CustomizationLevel, FittingPreference } from '../../types'
import { StepLayout } from '../StepLayout'

export function Step6Personalization() {
  const selections = useAtelierStore((s) => s.selections)
  const setSelection = useAtelierStore((s) => s.setSelection)
  const nextStep = useAtelierStore((s) => s.nextStep)

  const customizationSelected = selections.customization_level
  const fittingSelected = selections.fitting_preference

  const handleCustomization = (value: CustomizationLevel) => {
    setSelection('customization_level', customizationSelected === value ? undefined : value)
  }

  const handleFitting = (value: FittingPreference) => {
    setSelection('fitting_preference', fittingSelected === value ? undefined : value)
  }

  return (
    <StepLayout stepNumber={6}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' as const }}
        className="flex flex-col items-center w-full"
      >
        {/* Section A: Customization Level */}
        <div className="w-full flex flex-col items-center mb-8">
           <h2
            className="text-xl text-center mb-2"
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-black)',
              lineHeight: 1.3,
            }}
          >
            Cum ai vrea să fie realizată piesa ta Zestal?
          </h2>

          <p
            className="text-sm text-center mb-4"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'rgba(0, 0, 0, 0.5)',
            }}
          >
            Piesele Zestal pot fi ajustate sau personalizate în funcție de preferințele tale.
          </p>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 max-w-3xl w-full">
            {customizationOptions.map((option, index) => (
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
                  selected={customizationSelected === option.value}
                  ariaLabel={option.label}
                  onClick={() => handleCustomization(option.value)}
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
        </div>

        {/* Section B: Fitting Preference */}
        <div className="w-full flex flex-col items-center mb-8">
           <h2
            className="text-xl text-center mb-4"
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-black)',
              lineHeight: 1.3,
            }}
          >
            Unde ai prefera să aibă loc procesul de fitting?
          </h2>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 max-w-3xl w-full">
            {fittingOptions.map((option, index) => (
              <motion.div
                            key={option.value}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.35,
                              delay: 0.18 + index * 0.06,
                              ease: 'easeOut' as const,
                            }}
                            className="h-full"
                          >
                <Card
                  role="radio"
                  selected={fittingSelected === option.value}
                  ariaLabel={option.label}
                  onClick={() => handleFitting(option.value)}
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
        </div>

        {/* Section C: Optional Notes */}
        <motion.div
          className="w-full flex flex-col items-center mb-8 max-w-3xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.35,
            delay: 0.36,
            ease: 'easeOut' as const,
          }}
        >
          <h2
            className="text-xl text-center mb-4"
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-black)',
              lineHeight: 1.3,
            }}
          >
            Alte detalii despre designul dorit{' '}
            <span style={{ color: 'rgba(0, 0, 0, 0.35)' }}>(opțional)</span>
          </h2>

          <textarea
            value={selections.personalization_notes ?? ''}
            onChange={(e) => setSelection('personalization_notes', e.target.value)}
            placeholder={"Exemple:\nMi-ar plăcea un guler tip bărcuță\nPrefer un decolteu în V\nAș prefera mâneci lungi"}
            className="w-full min-h-[80px] resize-none rounded p-3"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
              lineHeight: 1.6,
              color: 'var(--color-black)',
              background: 'transparent',
              border: '1px solid rgba(0, 0, 0, 0.15)',
              outline: 'none',
            }}
          />
        </motion.div>

        {/* Continue Button */}
        <div className="mt-2 w-full md:w-auto">
          <Button
            variant="primary"
            size="lg"
            className="w-full md:w-auto"
            disabled={!customizationSelected || !fittingSelected}
            onClick={nextStep}
          >
            Continuă
          </Button>
        </div>
      </motion.div>
    </StepLayout>
  )
}
