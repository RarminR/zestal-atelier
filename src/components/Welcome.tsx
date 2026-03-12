import { motion } from 'framer-motion'
import { useAtelierStore } from '../store'
import { Button } from './ui/Button'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
}

export function Welcome() {
  const nextStep = useAtelierStore((state) => state.nextStep)

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center px-4 md:px-6"
      style={{ background: 'var(--color-black)' }}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1
        className="text-4xl md:text-7xl tracking-[0.15em] md:tracking-[0.3em] uppercase"
        style={{
          fontFamily: 'var(--font-heading)',
          color: 'var(--color-white)',
        }}
        variants={itemVariants}
      >
        ZESTAL
      </motion.h1>

      <motion.p
        className="text-xs tracking-[0.5em] uppercase mt-3"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--color-mint)',
          fontVariant: 'small-caps',
        }}
        variants={itemVariants}
      >
        Digital Atelier
      </motion.p>

      <motion.div
        className="w-16 my-10"
        style={{
          height: '1px',
          background: 'rgba(255, 255, 255, 0.2)',
        }}
        variants={itemVariants}
      />

      <motion.h2
        className="text-2xl md:text-3xl text-center"
        style={{
          fontFamily: 'var(--font-heading)',
          color: 'var(--color-white)',
        }}
        variants={itemVariants}
      >
        Bun venit la Atelierul ZESTAL
      </motion.h2>

      <motion.p
        className="text-sm mt-4 text-center"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'rgba(255, 255, 255, 0.7)',
        }}
        variants={itemVariants}
      >
        Această experiență de styling durează mai puțin de 2 minute
      </motion.p>

      <motion.p
        className="text-sm mt-2 text-center italic"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'rgba(255, 255, 255, 0.5)',
        }}
        variants={itemVariants}
      >
        Vom descoperi împreună piesa perfectă pentru seara ta
      </motion.p>

      <motion.div className="mt-10 w-full md:w-auto" variants={itemVariants}>
        <Button
          variant="primary"
          size="lg"
          onClick={nextStep}
          className="!border-white/20 w-full md:w-auto"
        >
          Începe experiența
        </Button>
      </motion.div>

      <motion.p
        className="text-xs mt-8 text-center"
        style={{
          fontFamily: 'var(--font-body)',
          color: 'rgba(255, 255, 255, 0.3)',
        }}
        variants={itemVariants}
      >
        Confidențialitate garantată · Fără obligații
      </motion.p>
    </motion.div>
  )
}
