import type {
  UserSelections,
  LeadData,
  Dress,
  Recommendation,
  EventType,
  StyleMood,
  Silhouette,
  DetailElement,
} from '../types'

const eventLabels: Record<EventType, string> = {
  opera: 'Operă',
  romantic_dinner: 'Cină romantică',
  restaurant_date: 'Restaurant Date',
  theater_premiere: 'Premieră de teatru',
  cocktail: 'Cocktail',
  vernissage: 'Vernisaj',
  wedding_guest: 'Invitată la nuntă',
  special_occasion: 'Ocazie specială',
}

const styleLabels: Record<StyleMood, string> = {
  elegant_regal: 'Elegant & regal',
  dramatic_artistic: 'Dramatic & artistic',
  feminine_romantic: 'Feminin & romantic',
  modern_minimalist: 'Modern & minimalist',
  statement_couture: 'Statement couture',
}

const silhouetteLabels: Record<Silhouette, string> = {
  couture_structured: 'Couture structurată',
  elegant_tailored: 'Eleganță croită',
  fluid_silhouette: 'Siluetă fluidă',
  sculpted_waist: 'Talie sculptată',
  statement_relaxed: 'Statement relaxat',
}

const detailLabels: Record<DetailElement, string> = {
  embroidery: 'Broderii',
  stones: 'Pietre',
  pearls: 'Perle',
  minimal_finishes: 'Finisaje minimaliste',
  statement_sleeves: 'Mâneci statement',
}

const SCORE_EVENT_TYPE = 30
const SCORE_STYLE_PRIMARY = 20
const SCORE_STYLE_SECONDARY = 10
const SCORE_SILHOUETTE = 20
const SCORE_STRUCTURE = 10
const SCORE_PER_DETAIL = 2
const SCORE_DETAIL_CAP = 10
const MAX_SCORE = 90
const TOP_N = 3
const MAX_DETAIL_REASONS = 2

interface ScoredDress {
  dress: Dress
  score: number
  reasons: string[]
}

function scoreDress(
  selections: Partial<UserSelections>,
  dress: Dress
): ScoredDress {
  let score = 0
  const reasons: string[] = []

  // Event type match (+30)
  if (
    selections.event_type &&
    dress.tags.eventTypes.includes(selections.event_type)
  ) {
    score += SCORE_EVENT_TYPE
    reasons.push(
      `Potrivită pentru ${eventLabels[selections.event_type]}`
    )
  }

  // Primary style mood match (+20)
  if (
    selections.style_primary &&
    dress.tags.styleMoods.includes(selections.style_primary)
  ) {
    score += SCORE_STYLE_PRIMARY
    reasons.push(
      `Reflectă stilul tău ${styleLabels[selections.style_primary]}`
    )
  }

  // Secondary style mood match (+10)
  if (
    selections.style_secondary &&
    dress.tags.styleMoods.includes(selections.style_secondary)
  ) {
    score += SCORE_STYLE_SECONDARY
    reasons.push(
      `Completează cu ${styleLabels[selections.style_secondary]}`
    )
  }

  // Silhouette preference match (+20)
  if (
    selections.silhouette_preference &&
    dress.tags.silhouettes.includes(selections.silhouette_preference)
  ) {
    score += SCORE_SILHOUETTE
    reasons.push(
      `Siluetă ${silhouetteLabels[selections.silhouette_preference]} conform preferinței tale`
    )
  }

  // Structure preference match (+10)
  if (
    selections.structure_preference &&
    dress.tags.structures.includes(selections.structure_preference)
  ) {
    score += SCORE_STRUCTURE
    reasons.push('Structura piesei se aliniază cu preferința ta')
  }

  // Detail elements match (+2 each, max +10)
  if (selections.detail_elements && selections.detail_elements.length > 0) {
    let detailScore = 0
    let detailReasonsAdded = 0

    for (const detail of selections.detail_elements) {
      if (dress.tags.details.includes(detail)) {
        detailScore = Math.min(detailScore + SCORE_PER_DETAIL, SCORE_DETAIL_CAP)

        if (detailReasonsAdded < MAX_DETAIL_REASONS) {
          reasons.push(
            `Detalii ${detailLabels[detail]} conform selecției tale`
          )
          detailReasonsAdded++
        }
      }
    }

    score += detailScore
  }

  return { dress, score, reasons }
}

/**
 * Curates the top 3 dress recommendations based on client preferences.
 * Scores each dress against selections and returns them sorted by match
 * percentage in descending order.
 */
export function getRecommendations(
  selections: Partial<UserSelections>,
  dresses: Dress[]
): Recommendation[] {
  const scored = dresses
    .map((dress) => scoreDress(selections, dress))
    .sort((a, b) => b.score - a.score)
    .slice(0, TOP_N)

  return scored.map(({ dress, score, reasons }) => ({
    dress,
    matchPercentage: Math.round((score / MAX_SCORE) * 100),
    matchReasons: reasons.length > 0 ? reasons : ['Selecție curatoriată de atelier'],
  }))
}

/**
 * Determines lead priority for the sales team based on client selections
 * and whether contact data has been submitted.
 */
export function getLeadPriority(
  selections: Partial<UserSelections>,
  leadData: LeadData | null
): 'high' | 'medium' | 'low' {
  if (!leadData) return 'low'

  const isBespoke = selections.customization_level === 'bespoke'
  const isShowroom = selections.fitting_preference === 'showroom'
  const isHighEvent =
    selections.event_type === 'opera' ||
    selections.event_type === 'theater_premiere'

  if (isBespoke && isShowroom && isHighEvent) return 'high'
  if (selections.customization_level === 'made_to_measure' || isShowroom)
    return 'medium'
  return 'low'
}
