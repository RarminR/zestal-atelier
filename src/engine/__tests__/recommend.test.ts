import { describe, it, expect } from 'vitest'
import { getRecommendations, getLeadPriority } from '../index'
import { dresses } from '../../data/dresses'
import type { Dress, UserSelections, LeadData } from '../../types'

const makeDress = (overrides: Partial<Dress> = {}): Dress => ({
  id: 'test-001',
  name: 'Test Dress',
  collection: 'Test Collection',
  imageUrl: 'https://example.com/dress.jpg',
  description: 'A test dress',
  tags: {
    eventTypes: ['opera'],
    styleMoods: ['elegant_regal'],
    silhouettes: ['couture_structured'],
    structures: ['structured_sculptural'],
    details: ['embroidery', 'stones'],
  },
  ...overrides,
})

describe('getRecommendations', () => {
  it('returns exactly 3 recommendations from the full catalog', () => {
    const selections: Partial<UserSelections> = { event_type: 'opera' }
    const results = getRecommendations(selections, dresses)
    expect(results).toHaveLength(3)
  })

  it('returns results sorted by matchPercentage descending', () => {
    const selections: Partial<UserSelections> = {
      event_type: 'opera',
      style_primary: 'elegant_regal',
      silhouette_preference: 'couture_structured',
    }
    const results = getRecommendations(selections, dresses)
    for (let i = 1; i < results.length; i++) {
      expect(results[i - 1].matchPercentage).toBeGreaterThanOrEqual(
        results[i].matchPercentage
      )
    }
  })

  it('returns empty reasons fallback as Romanian curatorial text', () => {
    const emptyDress = makeDress({
      id: 'empty-match',
      tags: {
        eventTypes: [],
        styleMoods: [],
        silhouettes: [],
        structures: [],
        details: [],
      },
    })
    const results = getRecommendations({}, [emptyDress])
    expect(results[0].matchReasons).toEqual([
      'Selecție curatoriată de atelier',
    ])
  })

  it('handles empty selections gracefully', () => {
    const results = getRecommendations({}, dresses)
    expect(results).toHaveLength(3)
    results.forEach((rec) => {
      expect(rec.matchPercentage).toBe(0)
      expect(rec.matchReasons).toEqual(['Selecție curatoriată de atelier'])
    })
  })

  it('calculates matchPercentage correctly for a perfect match', () => {
    const perfectDress = makeDress()
    const selections: Partial<UserSelections> = {
      event_type: 'opera',
      style_primary: 'elegant_regal',
      silhouette_preference: 'couture_structured',
      structure_preference: 'structured_sculptural',
      detail_elements: ['embroidery', 'stones'],
    }
    const results = getRecommendations(selections, [perfectDress])
    // 30 + 20 + 20 + 10 + 4 = 84 out of 90 → round(84/90*100) = 93
    expect(results[0].matchPercentage).toBe(93)
  })

  it('generates Romanian-language reasons for matched criteria', () => {
    const selections: Partial<UserSelections> = {
      event_type: 'opera',
      style_primary: 'elegant_regal',
    }
    const dress = makeDress()
    const results = getRecommendations(selections, [dress])
    expect(results[0].matchReasons).toEqual(
      expect.arrayContaining([
        expect.stringContaining('Potrivită pentru'),
        expect.stringContaining('Reflectă stilul tău'),
      ])
    )
  })

  it('caps detail score at 10 even with many matching details', () => {
    const detailedDress = makeDress({
      tags: {
        eventTypes: [],
        styleMoods: [],
        silhouettes: [],
        structures: [],
        details: [
          'embroidery',
          'stones',
          'pearls',
          'minimal_finishes',
          'statement_sleeves',
        ],
      },
    })
    const selections: Partial<UserSelections> = {
      detail_elements: [
        'embroidery',
        'stones',
        'pearls',
        'minimal_finishes',
        'statement_sleeves',
      ],
    }
    const results = getRecommendations(selections, [detailedDress])
    // 5 details × 2 = 10, but cap is 10 → round(10/90*100) = 11
    expect(results[0].matchPercentage).toBe(11)
  })

  it('returns fewer results when catalog has fewer than 3 dresses', () => {
    const single = makeDress()
    const results = getRecommendations({ event_type: 'opera' }, [single])
    expect(results).toHaveLength(1)
  })
})

describe('getLeadPriority', () => {
  const baseLead: LeadData = {
    firstName: 'Maria',
    email: 'maria@example.com',
    phone: '+40712345678',
    submittedAt: new Date().toISOString(),
  }

  it('returns "low" when leadData is null', () => {
    expect(getLeadPriority({}, null)).toBe('low')
  })

  it('returns "high" for bespoke + showroom + high event', () => {
    const selections: Partial<UserSelections> = {
      customization_level: 'bespoke',
      fitting_preference: 'showroom',
      event_type: 'opera',
    }
    expect(getLeadPriority(selections, baseLead)).toBe('high')
  })

  it('returns "medium" for made_to_measure', () => {
    const selections: Partial<UserSelections> = {
      customization_level: 'made_to_measure',
    }
    expect(getLeadPriority(selections, baseLead)).toBe('medium')
  })

  it('returns "low" for adjusted + online', () => {
    const selections: Partial<UserSelections> = {
      customization_level: 'adjusted',
      fitting_preference: 'online',
    }
    expect(getLeadPriority(selections, baseLead)).toBe('low')
  })
})
