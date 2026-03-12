import { AnimatePresence, motion } from 'framer-motion'
import { useAtelierStore } from './store'
import { Welcome } from './components/Welcome'
import { Step1Occasion } from './components/steps/Step1Occasion'
import { Step2StyleMood } from './components/steps/Step2StyleMood'
import { Step3Silhouette } from './components/steps/Step3Silhouette'
import { Step4Structure } from './components/steps/Step4Structure'
import { Step5Details } from './components/steps/Step5Details'
import { Step6Personalization } from './components/steps/Step6Personalization'
import { Step7LeadCapture } from './components/steps/Step7LeadCapture'
import { LoadingTransition } from './components/LoadingTransition'
import { Recommendation } from './components/Recommendation'

const stepComponents: Record<number, () => React.ReactElement> = {
  0: () => <Welcome />,
  1: () => <Step1Occasion />,
  2: () => <Step2StyleMood />,
  3: () => <Step3Silhouette />,
  4: () => <Step4Structure />,
  5: () => <Step5Details />,
  6: () => <Step6Personalization />,
  7: () => <Step7LeadCapture />,
  8: () => <LoadingTransition />,
  9: () => <Recommendation />,
}

export default function App() {
  const currentStep = useAtelierStore((state) => state.currentStep)
  const render = stepComponents[currentStep] ?? stepComponents[0]

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-black)' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {render()}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
