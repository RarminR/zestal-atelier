import type {
  EventType,
  StyleMood,
  Silhouette,
  Structure,
  DetailElement,
  AccessoryPreference,
  CustomizationLevel,
  FittingPreference,
  ContactMethod
} from './steps'

export interface UserSelections {
  event_type?: EventType
  style_primary?: StyleMood
  style_secondary?: StyleMood
  silhouette_preference?: Silhouette
  structure_preference?: Structure
  detail_elements?: DetailElement[]
  accessory_preferences?: AccessoryPreference[]
  customization_level?: CustomizationLevel
  fitting_preference?: FittingPreference
  personalization_notes?: string
}

export interface LeadData {
  firstName: string
  email: string
  phone: string
  contactMethod?: ContactMethod
  submittedAt: string
}
