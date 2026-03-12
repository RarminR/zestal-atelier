import { motion } from 'framer-motion'
import { useAtelierStore } from '../../store'
import { Card, Button } from '../ui'
import { customizationOptions, fittingOptions } from '../../data/step-options'
import type { CustomizationLevel, FittingPreference } from '../../types'
import { StepLayout } from '../StepLayout'

export function Step6Personalization() {
  const { selections, setSelection, nextStep } = useAtelierStore((state) => ({
    selections: state.selections,
    setSelection: state.setSelection,
    nextStep: state.nextStep,
  }))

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
            className="text-xl text-center mb-4"
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-white)',
              lineHeight: 1.3,
            }}
          >
            C&#226;t de personalizat&#259; &#238;&#539;i dore&#537;ti experien&#539;a?
          </h2>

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
              >
                <Card
                  selected={customizationSelected === option.value}
                  onClick={() => handleCustomization(option.value)}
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
        </div>

        {/* Section B: Fitting Preference */}
        <div className="w-full flex flex-col items-center mb-8">
          <h2
            className="text-xl text-center mb-4"
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-white)',
              lineHeight: 1.3,
            }}
          >
            Cum preferi proba?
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
              >
                <Card
                  selected={fittingSelected === option.value}
                  onClick={() => handleFitting(option.value)}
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
              color: 'var(--color-white)',
              lineHeight: 1.3,
            }}
          >
            Dore&#537;ti s&#259; adaugi ceva?{' '}
            <span style={{ color: 'rgba(255, 255, 255, 0.4)' }}>(op&#539;ional)</span>
          </h2>

          <textarea
            value={selections.personalization_notes ?? ''}
            onChange={(e) => setSelection('personalization_notes', e.target.value)}
            placeholder="Orice detaliu care te define&#537;te..."
            className="w-full min-h-[80px] resize-none rounded p-3"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
              lineHeight: 1.6,
              color: 'var(--color-white)',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              outline: 'none',
            }}
          />
        </motion.div>

        {/* Continue Button */}
        <div className="mt-2">
          <Button
            variant="primary"
            size="lg"
            disabled={!customizationSelected || !fittingSelected}
            onClick={nextStep}
          >
            Continu&#259;
          </Button>
        </div>
      </motion.div>
    </StepLayout>
  )
}
