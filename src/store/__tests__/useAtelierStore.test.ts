import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useAtelierStore } from '../useAtelierStore'
import type { LeadData, Recommendation } from '../../types'

const mockLocalStorage = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value
    }),
    removeItem: vi.fn((key: string) => {
      delete store[key]
    }),
    clear: vi.fn(() => {
      store = {}
    }),
    get length() {
      return Object.keys(store).length
    },
    key: vi.fn((_index: number) => null),
  }
})()

beforeEach(() => {
  useAtelierStore.setState({
    currentStep: 0,
    selections: {},
    leadData: null,
    recommendations: null,
    isComplete: false,
  })
  mockLocalStorage.clear()
  vi.stubGlobal('localStorage', mockLocalStorage)
})

describe('useAtelierStore', () => {
  it('has correct initial state', () => {
    const state = useAtelierStore.getState()
    expect(state.currentStep).toBe(0)
    expect(state.selections).toEqual({})
    expect(state.leadData).toBeNull()
    expect(state.recommendations).toBeNull()
    expect(state.isComplete).toBe(false)
  })

  describe('nextStep / prevStep', () => {
    it('increments currentStep', () => {
      useAtelierStore.getState().nextStep()
      expect(useAtelierStore.getState().currentStep).toBe(1)
    })

    it('decrements currentStep but never below 0', () => {
      useAtelierStore.getState().prevStep()
      expect(useAtelierStore.getState().currentStep).toBe(0)

      useAtelierStore.setState({ currentStep: 3 })
      useAtelierStore.getState().prevStep()
      expect(useAtelierStore.getState().currentStep).toBe(2)
    })

    it('blocks advancing past step 7 without leadData', () => {
      useAtelierStore.setState({ currentStep: 7 })
      useAtelierStore.getState().nextStep()
      expect(useAtelierStore.getState().currentStep).toBe(7)
    })

    it('allows advancing past step 7 when leadData is set', () => {
      const lead: LeadData = {
        firstName: 'Ana',
        email: 'ana@example.com',
        phone: '+40700000000',
        submittedAt: '2026-01-01T00:00:00.000Z',
      }
      useAtelierStore.setState({ currentStep: 7, leadData: lead })
      useAtelierStore.getState().nextStep()
      expect(useAtelierStore.getState().currentStep).toBe(8)
    })
  })

  describe('setSelection', () => {
    it('merges a single selection into the selections object', () => {
      useAtelierStore.getState().setSelection('event_type', 'opera')
      expect(useAtelierStore.getState().selections.event_type).toBe('opera')
    })

    it('preserves existing selections when adding new ones', () => {
      useAtelierStore.getState().setSelection('event_type', 'opera')
      useAtelierStore
        .getState()
        .setSelection('style_primary', 'elegant_regal')
      const { selections } = useAtelierStore.getState()
      expect(selections.event_type).toBe('opera')
      expect(selections.style_primary).toBe('elegant_regal')
    })

    it('handles array fields like accessory_preferences', () => {
      useAtelierStore
        .getState()
        .setSelection('accessory_preferences', ['tiara', 'belt'])
      expect(
        useAtelierStore.getState().selections.accessory_preferences
      ).toEqual(['tiara', 'belt'])
    })
  })

  describe('setLeadData', () => {
    const lead: LeadData = {
      firstName: 'Maria',
      email: 'maria@example.com',
      phone: '+40712345678',
      submittedAt: '2026-03-12T10:00:00.000Z',
    }

    it('sets leadData in the store', () => {
      useAtelierStore.getState().setLeadData(lead)
      expect(useAtelierStore.getState().leadData).toEqual(lead)
    })

    it('persists leadData to localStorage with correct key', () => {
      useAtelierStore.getState().setLeadData(lead)
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
        `zestal_lead_${lead.submittedAt}`,
        JSON.stringify(lead)
      )
    })

    it('does NOT advance the step', () => {
      useAtelierStore.getState().setLeadData(lead)
      expect(useAtelierStore.getState().currentStep).toBe(0)
    })
  })

  describe('setRecommendations', () => {
    it('sets recommendations and marks isComplete true', () => {
      const recs: Recommendation[] = [
        {
          dress: {
            id: 'z-001',
            name: 'Test',
            collection: 'Test',
            imageUrl: '',
            description: '',
            tags: {
              eventTypes: [],
              styleMoods: [],
              silhouettes: [],
              structures: [],
              details: [],
            },
          },
          matchPercentage: 90,
          matchReasons: ['Reason'],
        },
      ]
      useAtelierStore.getState().setRecommendations(recs)
      expect(useAtelierStore.getState().recommendations).toEqual(recs)
      expect(useAtelierStore.getState().isComplete).toBe(true)
    })
  })

  describe('reset', () => {
    it('restores the store to initial state', () => {
      useAtelierStore.setState({
        currentStep: 5,
        selections: { event_type: 'opera' },
        leadData: {
          firstName: 'X',
          email: 'x@x.com',
          phone: '123',
          submittedAt: 'ts',
        },
        recommendations: [],
        isComplete: true,
      })

      useAtelierStore.getState().reset()

      const state = useAtelierStore.getState()
      expect(state.currentStep).toBe(0)
      expect(state.selections).toEqual({})
      expect(state.leadData).toBeNull()
      expect(state.recommendations).toBeNull()
      expect(state.isComplete).toBe(false)
    })
  })
})
