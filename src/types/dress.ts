import type {
  EventType,
  StyleMood,
  Silhouette,
  Structure,
  DetailElement
} from './steps'

export interface DressTags {
  eventTypes: EventType[]
  styleMoods: StyleMood[]
  silhouettes: Silhouette[]
  structures: Structure[]
  details: DetailElement[]
}

export interface Dress {
  id: string
  name: string
  collection: string
  imageUrl: string
  description: string
  tags: DressTags
  price_range?: string
}

export interface Recommendation {
  dress: Dress
  matchPercentage: number
  matchReasons: string[]
}
