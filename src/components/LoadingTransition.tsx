import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAtelierStore } from '../store'
import { getRecommendations } from '../engine'
import { dresses } from '../data/dresses'

const dots = [0, 1, 2] as const

export function LoadingTransition() {
  const selections = useAtelierStore((s) => s.selections)
  const goToStep = useAtelierStore((s) => s.goToStep)
  const setRecommendations = useAtelierStore((s) => s.setRecommendations)

  useEffect(() => {
    const recs = getRecommendations(selections, dresses)
    setRecommendations(recs)

    const timer = setTimeout(() => {
      goToStep(9)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ background: 'var(--color-black)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <p
        className="text-center"
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.5rem',
          color: 'var(--color-white)',
          letterSpacing: '0.05em',
        }}
      >
        Pregătim propunerea ta de styling Zestal…
      </p>

      <div className="flex items-center mt-6">
        {dots.map((i) => (
          <motion.span
            key={i}
            className="mx-1 rounded-full"
            style={{
              width: 6,
              height: 6,
              background: 'var(--color-mint)',
            }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: 'easeInOut' as const,
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}
