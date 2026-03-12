import { motion } from 'framer-motion'
import type { Recommendation as RecommendationType } from '../types'
import { useAtelierStore } from '../store'
import { Button } from './ui/Button'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
}

const headerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
}

function DressCard({ rec }: { rec: RecommendationType }) {
  return (
    <motion.div
      variants={itemVariants}
      style={{
        background: 'var(--color-black)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          aspectRatio: '3 / 4',
          background: 'linear-gradient(180deg, rgba(30,30,30,1) 0%, rgba(15,15,15,1) 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            color: 'var(--color-mint)',
            fontSize: 'var(--text-h3)',
            letterSpacing: '0.3em',
            opacity: 0.4,
          }}
        >
          ZESTAL
        </span>
      </div>

      <div style={{ padding: 'var(--space-lg)' }}>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--color-mint)',
            fontSize: 'var(--text-xs)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          {rec.matchPercentage}% compatibilitate
        </p>

        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            color: 'var(--color-white)',
            fontSize: 'var(--text-h3)',
            marginTop: 'var(--space-sm)',
            lineHeight: 1.3,
          }}
        >
          {rec.dress.name}
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            color: 'rgba(255, 255, 255, 0.4)',
            fontSize: 'var(--text-xs)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginTop: 'var(--space-xs)',
          }}
        >
          {rec.dress.collection}
        </p>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: 'var(--text-small)',
            marginTop: 'var(--space-md)',
            lineHeight: 1.7,
          }}
        >
          {rec.dress.description}
        </p>

        {rec.matchReasons.length > 0 && (
          <div
            className="flex flex-wrap gap-2"
            style={{ marginTop: 'var(--space-md)' }}
          >
            {rec.matchReasons.map((reason) => (
              <span
                key={reason}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-xs)',
                  color: 'rgba(255, 255, 255, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  padding: '4px 10px',
                  borderRadius: '9999px',
                }}
              >
                {reason}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function Recommendation() {
  const recommendations = useAtelierStore((s) => s.recommendations)
  const leadData = useAtelierStore((s) => s.leadData)
  const reset = useAtelierStore((s) => s.reset)

  if (!recommendations || recommendations.length === 0) {
    return null
  }

  const firstName = leadData?.firstName ?? ''

  return (
    <div
      className="min-h-screen overflow-y-auto"
      style={{ background: 'var(--color-black)' }}
    >
      <motion.div
        className="text-center pt-10 md:pt-16 pb-8 px-4 md:px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={headerVariants}
          style={{
            fontFamily: 'var(--font-heading)',
            color: 'rgba(255, 255, 255, 0.5)',
            fontSize: 'var(--text-small)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          {firstName}, iat&#259; propunerea ta de styling
        </motion.p>

        <motion.h1
          variants={headerVariants}
          className="mt-2"
          style={{
            fontFamily: 'var(--font-heading)',
            color: 'var(--color-white)',
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            lineHeight: 1.2,
          }}
        >
          Propunerea ta de styling ZESTAL
        </motion.h1>

        <motion.p
          variants={headerVariants}
          className="mt-4"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'rgba(255, 255, 255, 0.4)',
            fontSize: 'var(--text-small)',
            letterSpacing: '0.1em',
          }}
        >
          Selec&#539;ie realizat&#259; de atelierul Zestal pentru tine
        </motion.p>
      </motion.div>

      <motion.div
        className="max-w-6xl mx-auto px-4 md:px-6 mt-8 md:mt-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {recommendations.map((rec) => (
            <DressCard key={rec.dress.id} rec={rec} />
          ))}
        </div>
      </motion.div>

      <motion.div
        className="text-center mt-10 md:mt-16 pb-10 md:pb-16 px-4 md:px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2, ease: 'easeOut' as const }}
      >
        <a href="#programare" className="block w-full md:w-auto md:inline-block">
          <Button
            variant="primary"
            size="lg"
            className="w-full md:w-auto !border-white/20 hover:!bg-[var(--color-mint)] hover:!text-black"
          >
            Programează-te în showroom
          </Button>
        </a>

        <div className="mt-4">
          <a
            href="#colectie"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'rgba(255, 255, 255, 0.4)',
              fontSize: 'var(--text-small)',
              letterSpacing: '0.05em',
              textDecoration: 'none',
              transition: 'color 0.3s ease',
            }}
            className="hover:!text-white"
          >
            Exploreaz&#259; colec&#539;ia complet&#259;
          </a>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer hover:!text-white/40 min-h-[44px]"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'rgba(255, 255, 255, 0.2)',
              fontSize: 'var(--text-xs)',
              background: 'none',
              border: 'none',
              letterSpacing: '0.05em',
              transition: 'color 0.3s ease',
            }}
          >
            Reseteaz&#259; experien&#539;a
          </button>
        </div>
      </motion.div>
    </div>
  )
}
