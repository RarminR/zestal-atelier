import { create } from 'zustand'
import type { UserSelections, LeadData, Recommendation } from '../types'

interface AtelierState {
  currentStep: number
  selections: Partial<UserSelections>
  leadData: LeadData | null
  recommendations: Recommendation[] | null
  isComplete: boolean
}

interface AtelierActions {
  nextStep: () => void
  prevStep: () => void
  goToStep: (step: number) => void
  setSelection: <K extends keyof UserSelections>(key: K, value: UserSelections[K]) => void
  setLeadData: (data: LeadData) => void
  setRecommendations: (recs: Recommendation[]) => void
  reset: () => void
}

type AtelierStore = AtelierState & AtelierActions

const initialState: AtelierState = {
  currentStep: 0,
  selections: {},
  leadData: null,
  recommendations: null,
  isComplete: false,
}

export const useAtelierStore = create<AtelierStore>((set, get) => ({
  ...initialState,

  nextStep: () => {
    const { currentStep, leadData } = get()
    // Guard: do not advance past step 7 unless leadData is set
    if (currentStep === 7 && !leadData) return
    set({ currentStep: currentStep + 1 })
  },

  prevStep: () => {
    const { currentStep } = get()
    set({ currentStep: Math.max(0, currentStep - 1) })
  },

  goToStep: (step: number) => {
    set({ currentStep: step })
  },

  setSelection: <K extends keyof UserSelections>(key: K, value: UserSelections[K]) => {
    const { selections } = get()
    set({ selections: { ...selections, [key]: value } })
  },

  setLeadData: (data: LeadData) => {
    try {
      localStorage.setItem(`zestal_lead_${data.submittedAt}`, JSON.stringify(data))
    } catch {
      // localStorage may be unavailable (SSR, private browsing quota)
    }
    set({ leadData: data })
  },

  setRecommendations: (recs: Recommendation[]) => {
    set({ recommendations: recs, isComplete: true })
  },

  reset: () => {
    set(initialState)
  },
}))
