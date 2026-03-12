import type { ReactNode } from 'react'

interface CardProps {
  selected?: boolean
  onClick?: () => void
  children: ReactNode
  className?: string
  disabled?: boolean
  role?: 'button' | 'radio' | 'checkbox'
  ariaLabel?: string
  ariaChecked?: boolean
}

export function Card({ 
  selected = false, 
  onClick, 
  children, 
  className = '', 
  disabled = false,
  role = 'button',
  ariaLabel,
  ariaChecked
}: CardProps) {
  const ariaProps = role === 'button' 
    ? { 'aria-pressed': selected }
    : { 'aria-checked': ariaChecked !== undefined ? ariaChecked : selected }

  return (
    <div
      role={role}
      tabIndex={disabled ? -1 : 0}
      {...ariaProps}
      {...(ariaLabel && { 'aria-label': ariaLabel })}
      onClick={disabled ? undefined : onClick}
      onKeyDown={(e) => {
        if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onClick?.()
        }
      }}
      className={`
        relative cursor-pointer transition-all duration-300
        border rounded-sm overflow-hidden h-full
        ${selected
          ? 'border-mint shadow-[0_0_0_2px_#A1D6CA]'
          : 'border-gray-200 hover:border-gray-400 hover:shadow-card'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
    >
      {children}
      {selected && (
        <div className="absolute top-2 right-2 w-5 h-5 bg-mint rounded-full flex items-center justify-center">
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      )}
    </div>
  )
}
