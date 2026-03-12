import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { useAtelierStore } from '../../store'
import { Button } from '../ui'
import { StepLayout } from '../StepLayout'
import type { ContactMethod } from '../../types'

const contactOptions: { value: ContactMethod; label: string }[] = [
  { value: 'phone', label: 'Telefon' },
  { value: 'email', label: 'Email' },
  { value: 'whatsapp', label: 'WhatsApp' },
]

export function Step7LeadCapture() {
  const { setLeadData, nextStep } = useAtelierStore((state) => ({
    setLeadData: state.setLeadData,
    nextStep: state.nextStep,
  }))

  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [contactMethod, setContactMethod] = useState<ContactMethod | undefined>(
    undefined
  )
  const [errors, setErrors] = useState<{
    firstName?: string
    email?: string
    phone?: string
  }>({})
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const validate = (): boolean => {
    const newErrors: { firstName?: string; email?: string; phone?: string } = {}

    if (!firstName.trim()) {
      newErrors.firstName = 'Prenumele este obligatoriu'
    }

    const trimmedEmail = email.trim()
    if (!trimmedEmail) {
      newErrors.email = 'Adresa de email este obligatorie'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      newErrors.email = 'Adresa de email nu este valid\u0103'
    }

    if (!phone.trim()) {
      newErrors.phone = 'Num\u0103rul de telefon este obligatoriu'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!validate()) return

    setLeadData({
      firstName: firstName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      contactMethod,
      submittedAt: new Date().toISOString(),
    })
    nextStep()
  }

  const getInputBorder = (field: string) => {
    if (errors[field as keyof typeof errors]) return '1px solid #f87171'
    if (focusedField === field) return '1px solid var(--color-mint)'
    return '1px solid rgba(255, 255, 255, 0.2)'
  }

  return (
    <StepLayout stepNumber={7} totalSteps={7}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' as const }}
        className="flex flex-col items-center w-full max-w-md"
      >
        {/* Title */}
        <h2
          className="text-center mb-2"
          style={{
            fontFamily: 'var(--font-heading)',
            color: 'var(--color-white)',
            fontSize: 'var(--text-h2)',
            lineHeight: 1.3,
          }}
        >
          Propunerea ta de styling Zestal este aproape preg&#259;tit&#259;.
        </h2>

        <p
          className="text-center mb-8"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'rgba(255, 255, 255, 0.5)',
            fontSize: 'var(--text-small)',
          }}
        >
          Completeaz&#259; datele tale pentru a descoperi selec&#539;ia personalizat&#259;.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full flex flex-col items-center">
          {/* First name */}
          <motion.div
            className="w-full mb-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1, ease: 'easeOut' as const }}
          >
            <input
              type="text"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value)
                if (errors.firstName)
                  setErrors((prev) => ({ ...prev, firstName: undefined }))
              }}
              onFocus={() => setFocusedField('firstName')}
              onBlur={() => setFocusedField(null)}
              placeholder="Prenume"
              className="placeholder:text-white/30"
              style={{
                width: '100%',
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-body)',
                color: 'var(--color-white)',
                background: 'rgba(255, 255, 255, 0.04)',
                border: 'none',
                borderBottom: getInputBorder('firstName'),
                padding: '12px 0',
                outline: 'none',
                transition: 'border-color 0.3s ease',
              }}
            />
            {errors.firstName && (
              <p
                style={{
                  color: '#f87171',
                  fontSize: 'var(--text-xs)',
                  fontFamily: 'var(--font-body)',
                  marginTop: '4px',
                }}
              >
                {errors.firstName}
              </p>
            )}
          </motion.div>

          {/* Email */}
          <motion.div
            className="w-full mb-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.18, ease: 'easeOut' as const }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (errors.email)
                  setErrors((prev) => ({ ...prev, email: undefined }))
              }}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              placeholder="Email"
              className="placeholder:text-white/30"
              style={{
                width: '100%',
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-body)',
                color: 'var(--color-white)',
                background: 'rgba(255, 255, 255, 0.04)',
                border: 'none',
                borderBottom: getInputBorder('email'),
                padding: '12px 0',
                outline: 'none',
                transition: 'border-color 0.3s ease',
              }}
            />
            {errors.email && (
              <p
                style={{
                  color: '#f87171',
                  fontSize: 'var(--text-xs)',
                  fontFamily: 'var(--font-body)',
                  marginTop: '4px',
                }}
              >
                {errors.email}
              </p>
            )}
          </motion.div>

          {/* Phone */}
          <motion.div
            className="w-full mb-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.26, ease: 'easeOut' as const }}
          >
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value)
                if (errors.phone)
                  setErrors((prev) => ({ ...prev, phone: undefined }))
              }}
              onFocus={() => setFocusedField('phone')}
              onBlur={() => setFocusedField(null)}
              placeholder="+40..."
              className="placeholder:text-white/30"
              style={{
                width: '100%',
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-body)',
                color: 'var(--color-white)',
                background: 'rgba(255, 255, 255, 0.04)',
                border: 'none',
                borderBottom: getInputBorder('phone'),
                padding: '12px 0',
                outline: 'none',
                transition: 'border-color 0.3s ease',
              }}
            />
            {errors.phone && (
              <p
                style={{
                  color: '#f87171',
                  fontSize: 'var(--text-xs)',
                  fontFamily: 'var(--font-body)',
                  marginTop: '4px',
                }}
              >
                {errors.phone}
              </p>
            )}
          </motion.div>

          {/* Contact method chips */}
          <motion.div
            className="w-full mb-8"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.34, ease: 'easeOut' as const }}
          >
            <p
              className="mb-3"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'rgba(255, 255, 255, 0.5)',
                fontSize: 'var(--text-xs)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              Metod&#259; preferat&#259; de contact{' '}
              <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>
                (op&#539;ional)
              </span>
            </p>
            <div className="flex gap-3">
              {contactOptions.map((method) => (
                <button
                  key={method.value}
                  type="button"
                  onClick={() =>
                    setContactMethod(
                      contactMethod === method.value ? undefined : method.value
                    )
                  }
                  className="flex-1 cursor-pointer"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-xs)',
                    color:
                      contactMethod === method.value
                        ? 'var(--color-mint)'
                        : 'rgba(255, 255, 255, 0.6)',
                    background:
                      contactMethod === method.value
                        ? 'rgba(161, 214, 202, 0.1)'
                        : 'rgba(255, 255, 255, 0.04)',
                    border:
                      contactMethod === method.value
                        ? '1px solid var(--color-mint)'
                        : '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '8px 0',
                    transition: 'all 0.3s ease',
                    letterSpacing: '0.05em',
                  }}
                >
                  {method.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Submit */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.42, ease: 'easeOut' as const }}
          >
            <Button type="submit" variant="primary" size="lg">
              Descover&#259; selec&#539;ia mea Zestal
            </Button>
          </motion.div>
        </form>
      </motion.div>
    </StepLayout>
  )
}
