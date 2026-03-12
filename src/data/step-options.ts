import type {
  EventType,
  StyleMood,
  Silhouette,
  Structure,
  DetailElement,
  AccessoryPreference,
  CustomizationLevel,
  FittingPreference
} from '../types'

export interface StepOption<T extends string> {
  value: T
  label: string
  description?: string
}

export const occasionOptions: StepOption<EventType>[] = [
  { value: 'opera', label: 'Operă / Seară la operă' },
  { value: 'romantic_dinner', label: 'Cină romantică' },
  { value: 'restaurant_date', label: 'Restaurant / Date night' },
  { value: 'theater_premiere', label: 'Premieră de teatru' },
  { value: 'cocktail', label: 'Eveniment cocktail' },
  { value: 'vernissage', label: 'Vernisaj / Galerie de artă' },
  { value: 'wedding_guest', label: 'Invitată la nuntă' },
  { value: 'special_occasion', label: 'O ocazie specială' }
]

export const styleMoodOptions: StepOption<StyleMood>[] = [
  { value: 'elegant_regal', label: 'Elegant & regal' },
  { value: 'dramatic_artistic', label: 'Dramatic & artistic' },
  { value: 'feminine_romantic', label: 'Feminin & romantic' },
  { value: 'modern_minimalist', label: 'Modern & minimalist' },
  { value: 'statement_couture', label: 'Statement couture' }
]

export const silhouetteOptions: StepOption<Silhouette>[] = [
  { value: 'couture_structured', label: 'Couture structurată' },
  { value: 'elegant_tailored', label: 'Eleganță croită' },
  { value: 'fluid_silhouette', label: 'Siluetă fluidă' },
  { value: 'sculpted_waist', label: 'Talie sculptată' },
  { value: 'statement_relaxed', label: 'Statement relaxat' }
]

export const structureOptions: StepOption<Structure>[] = [
  {
    value: 'structured_sculptural',
    label: 'Structurată & sculpturală',
    description: 'Forme definite care își păstrează arhitectura.'
  },
  {
    value: 'elegant_structure',
    label: 'Structură elegantă',
    description: 'Croială echilibrată între formă și confort.'
  },
  {
    value: 'fluid_movement',
    label: 'Fluidă & în mișcare',
    description: 'Mișcare delicată, naturală și elegantă.'
  },
  {
    value: 'light_delicate',
    label: 'Ușoară & delicată',
    description: 'Siluete aerate, cu o mișcare subtilă.'
  }
]

export const detailOptions: StepOption<DetailElement>[] = [
  { value: 'embroidery', label: 'Broderii decorative' },
  { value: 'stones', label: 'Aplicații cu pietre' },
  { value: 'pearls', label: 'Detalii cu perle' },
  { value: 'minimal_finishes', label: 'Finisaje minimaliste moderne' },
  { value: 'statement_sleeves', label: 'Mâneci statement' }
]

export const accessoryOptions: StepOption<AccessoryPreference>[] = [
  { value: 'belt', label: 'Brâu' },
  { value: 'sculptural_collar', label: 'Guler sculptural' },
  { value: 'tiara', label: 'Diademă / accesoriu pentru păr' },
  { value: 'statement_earrings', label: 'Cercei statement' }
]

export const customizationOptions: StepOption<CustomizationLevel>[] = [
  {
    value: 'adjusted',
    label: 'Piesă ajustată',
    description: 'Un design Zestal ajustat pe măsurile tale.'
  },
  {
    value: 'made_to_measure',
    label: 'Made-to-measure',
    description: 'O piesă croită special pentru proporțiile și preferințele tale.'
  },
  {
    value: 'bespoke',
    label: 'Bespoke design',
    description: 'O creație personalizată realizată împreună cu atelierul Zestal.'
  }
]

export const fittingOptions: StepOption<FittingPreference>[] = [
  { value: 'showroom', label: 'Programare în showroom' },
  { value: 'online', label: 'Consultație online' },
  { value: 'remote', label: 'Ghid de măsurare la distanță' }
]
