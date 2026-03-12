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
  {
    value: 'opera',
    label: 'Operă',
    description: 'Seară la operă sau concert simfonic'
  },
  {
    value: 'romantic_dinner',
    label: 'Cină romantică',
    description: 'Cină intimă la restaurant select'
  },
  {
    value: 'restaurant_date',
    label: 'Restaurant Date',
    description: 'Întâlnire la restaurant'
  },
  {
    value: 'theater_premiere',
    label: 'Premieră de teatru',
    description: 'Premieră sau spectacol de teatru'
  },
  {
    value: 'cocktail',
    label: 'Cocktail',
    description: 'Recepție sau petrecere cocktail'
  },
  {
    value: 'vernissage',
    label: 'Vernisaj',
    description: 'Deschidere de expoziție sau eveniment cultural'
  },
  {
    value: 'wedding_guest',
    label: 'Invitată la nuntă',
    description: 'Nuntă sau eveniment festiv'
  },
  {
    value: 'special_occasion',
    label: 'Ocazie specială',
    description: 'Aniversare sau eveniment personal important'
  }
]

export const styleMoodOptions: StepOption<StyleMood>[] = [
  {
    value: 'elegant_regal',
    label: 'Elegant & regal',
    description: 'Rafinament clasic, linie curată'
  },
  {
    value: 'dramatic_artistic',
    label: 'Dramatic & artistic',
    description: 'Expresie puternică, detalii îndrăznețe'
  },
  {
    value: 'feminine_romantic',
    label: 'Feminin & romantic',
    description: 'Delicatețe, drapaj fluid, detalii fine'
  },
  {
    value: 'modern_minimalist',
    label: 'Modern & minimalist',
    description: 'Simplitate deliberată, tăietură precisă'
  },
  {
    value: 'statement_couture',
    label: 'Statement couture',
    description: 'Piesă unică, impact vizual maxim'
  }
]

export const silhouetteOptions: StepOption<Silhouette>[] = [
  {
    value: 'couture_structured',
    label: 'Couture structurată',
    description: 'Volum arhitectural, formă definită'
  },
  {
    value: 'elegant_tailored',
    label: 'Eleganță croită',
    description: 'Linie dreaptă, tăietură precisă'
  },
  {
    value: 'fluid_silhouette',
    label: 'Siluetă fluidă',
    description: 'Curgere naturală, mișcare liberă'
  },
  {
    value: 'sculpted_waist',
    label: 'Talie sculptată',
    description: 'Talie marcată, fustă amplă sau dreaptă'
  },
  {
    value: 'statement_relaxed',
    label: 'Statement relaxat',
    description: 'Volum deliberat, confort și impact'
  }
]

export const structureOptions: StepOption<Structure>[] = [
  {
    value: 'structured_sculptural',
    label: 'Structurată & sculpturală',
    description: 'Formă riguroasă, arhitectură textilă'
  },
  {
    value: 'elegant_structure',
    label: 'Structură elegantă',
    description: 'Formă definită cu mișcare controlată'
  },
  {
    value: 'fluid_movement',
    label: 'Fluidă & în mișcare',
    description: 'Țesătură care curge, libertate totală'
  },
  {
    value: 'light_delicate',
    label: 'Ușoară & delicată',
    description: 'Materiale fine, transparențe, ușurință'
  }
]

export const detailOptions: StepOption<DetailElement>[] = [
  {
    value: 'embroidery',
    label: 'Broderii',
    description: 'Broderii manuale cu fir de mătase sau metalic'
  },
  {
    value: 'stones',
    label: 'Pietre',
    description: 'Cristale Swarovski sau pietre semi-prețioase'
  },
  {
    value: 'pearls',
    label: 'Perle',
    description: 'Perle naturale sau de cultură'
  },
  {
    value: 'minimal_finishes',
    label: 'Finisaje minimaliste',
    description: 'Detalii discrete, eleganță prin simplitate'
  },
  {
    value: 'statement_sleeves',
    label: 'Mâneci statement',
    description: 'Mâneci cu volum sau formă arhitecturală'
  }
]

export const accessoryOptions: StepOption<AccessoryPreference>[] = [
  {
    value: 'belt',
    label: 'Brâu',
    description: 'Brâu pentru definirea taliei'
  },
  {
    value: 'sculptural_collar',
    label: 'Guler sculptural',
    description: 'Guler cu formă arhitecturală'
  },
  {
    value: 'tiara',
    label: 'Diademă',
    description: 'Accesoriu de cap pentru ocazii speciale'
  },
  {
    value: 'statement_earrings',
    label: 'Cercei statement',
    description: 'Cercei cu impact vizual puternic'
  }
]

export const customizationOptions: StepOption<CustomizationLevel>[] = [
  {
    value: 'adjusted',
    label: 'Piesă ajustată',
    description: 'Ajustări de bază pentru potrivire perfectă'
  },
  {
    value: 'made_to_measure',
    label: 'Made-to-measure',
    description: 'Creată după măsurile tale exacte'
  },
  {
    value: 'bespoke',
    label: 'Bespoke design',
    description: 'Creație unică, de la zero, pentru tine'
  }
]

export const fittingOptions: StepOption<FittingPreference>[] = [
  {
    value: 'showroom',
    label: 'Showroom',
    description: 'Probă în atelierul ZESTAL'
  },
  {
    value: 'online',
    label: 'Online',
    description: 'Consultație video cu stilistul'
  },
  {
    value: 'remote',
    label: 'Remote',
    description: 'Ghid de măsurare și livrare la domiciliu'
  }
]
