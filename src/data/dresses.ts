import type { Dress } from '../types'

// Placeholder gradient image generator
const gradientPlaceholder = (colors: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">${colors}</linearGradient></defs><rect width="400" height="600" fill="url(#g)"/></svg>`)}`

export const dresses: Dress[] = [
  {
    id: 'zestal-001',
    name: 'Nocturnă în Negru',
    collection: 'Colecția Eternitate',
    imageUrl: gradientPlaceholder(
      '<stop offset="0%" stop-color="#1a1a1a"/><stop offset="100%" stop-color="#2d2d2d"/>'
    ),
    description:
      'O rochie de seară cu siluetă sculptată, brodată manual cu fir de mătase. Perfectă pentru premierele de teatru și operă.',
    tags: {
      eventTypes: ['opera', 'theater_premiere'],
      styleMoods: ['elegant_regal', 'dramatic_artistic'],
      silhouettes: ['couture_structured'],
      structures: ['structured_sculptural'],
      details: ['embroidery', 'stones']
    },
    price_range: 'Premium'
  },
  {
    id: 'zestal-002',
    name: 'Lumina de Lună',
    collection: 'Colecția Eternitate',
    imageUrl: gradientPlaceholder(
      '<stop offset="0%" stop-color="#e8e0d5"/><stop offset="100%" stop-color="#c9b99a"/>'
    ),
    description:
      'Rochie fluidă din mătase naturală, cu drapaj elegant. Ideală pentru cine romantice și ocazii speciale.',
    tags: {
      eventTypes: ['romantic_dinner', 'special_occasion'],
      styleMoods: ['feminine_romantic', 'elegant_regal'],
      silhouettes: ['fluid_silhouette'],
      structures: ['fluid_movement'],
      details: ['pearls', 'minimal_finishes']
    },
    price_range: 'Luxury'
  },
  {
    id: 'zestal-003',
    name: 'Artă Vie',
    collection: 'Colecția Avangardă',
    imageUrl: gradientPlaceholder(
      '<stop offset="0%" stop-color="#2c1810"/><stop offset="100%" stop-color="#8b4513"/>'
    ),
    description:
      'Creație statement cu volum arhitectural și detalii sculptate. Pentru vernisaje și evenimente artistice.',
    tags: {
      eventTypes: ['vernissage', 'cocktail'],
      styleMoods: ['dramatic_artistic', 'statement_couture'],
      silhouettes: ['statement_relaxed'],
      structures: ['structured_sculptural'],
      details: ['statement_sleeves', 'embroidery']
    },
    price_range: 'Couture'
  },
  {
    id: 'zestal-004',
    name: 'Grație Minimală',
    collection: 'Colecția Esențe',
    imageUrl: gradientPlaceholder(
      '<stop offset="0%" stop-color="#f0ede8"/><stop offset="100%" stop-color="#d4cfc8"/>'
    ),
    description:
      'Linie curată, tăietură precisă. Eleganță prin simplitate pentru restaurante și cocktail-uri.',
    tags: {
      eventTypes: ['restaurant_date', 'cocktail'],
      styleMoods: ['modern_minimalist'],
      silhouettes: ['elegant_tailored'],
      structures: ['elegant_structure'],
      details: ['minimal_finishes']
    },
    price_range: 'Premium'
  },
  {
    id: 'zestal-005',
    name: 'Prințesă Modernă',
    collection: 'Colecția Eternitate',
    imageUrl: gradientPlaceholder(
      '<stop offset="0%" stop-color="#f5e6e8"/><stop offset="100%" stop-color="#d4a0a8"/>'
    ),
    description:
      'Rochie de mireasă sau invitată, cu talie sculptată și fustă amplă. Perfectă pentru nunți.',
    tags: {
      eventTypes: ['wedding_guest', 'special_occasion'],
      styleMoods: ['feminine_romantic', 'elegant_regal'],
      silhouettes: ['sculpted_waist'],
      structures: ['elegant_structure'],
      details: ['pearls', 'embroidery']
    },
    price_range: 'Luxury'
  },
  {
    id: 'zestal-006',
    name: 'Seară de Gală',
    collection: 'Colecția Eternitate',
    imageUrl: gradientPlaceholder(
      '<stop offset="0%" stop-color="#0d0d0d"/><stop offset="100%" stop-color="#1a1a2e"/>'
    ),
    description:
      'Rochie de gală cu trena scurtă și detalii cu pietre Swarovski. Eleganță regală pentru operă.',
    tags: {
      eventTypes: ['opera', 'special_occasion'],
      styleMoods: ['elegant_regal'],
      silhouettes: ['couture_structured'],
      structures: ['structured_sculptural'],
      details: ['stones', 'embroidery']
    },
    price_range: 'Couture'
  },
  {
    id: 'zestal-007',
    name: 'Cocktail Couture',
    collection: 'Colecția Avangardă',
    imageUrl: gradientPlaceholder(
      '<stop offset="0%" stop-color="#1c1c1c"/><stop offset="100%" stop-color="#3d3d3d"/>'
    ),
    description:
      'Mini rochie cu volum arhitectural la umeri. Statement puternic pentru cocktail-uri și vernisaje.',
    tags: {
      eventTypes: ['cocktail', 'vernissage'],
      styleMoods: ['statement_couture', 'dramatic_artistic'],
      silhouettes: ['statement_relaxed'],
      structures: ['structured_sculptural'],
      details: ['statement_sleeves', 'stones']
    },
    price_range: 'Couture'
  },
  {
    id: 'zestal-008',
    name: 'Romantism Fluid',
    collection: 'Colecția Esențe',
    imageUrl: gradientPlaceholder(
      '<stop offset="0%" stop-color="#fce4ec"/><stop offset="100%" stop-color="#f8bbd0"/>'
    ),
    description:
      'Rochie midi cu drapaj romantic și detalii cu perle. Feminitate pură pentru cine și ocazii speciale.',
    tags: {
      eventTypes: ['romantic_dinner', 'restaurant_date'],
      styleMoods: ['feminine_romantic'],
      silhouettes: ['fluid_silhouette'],
      structures: ['light_delicate'],
      details: ['pearls', 'minimal_finishes']
    },
    price_range: 'Premium'
  },
  {
    id: 'zestal-009',
    name: 'Putere Minimalistă',
    collection: 'Colecția Esențe',
    imageUrl: gradientPlaceholder(
      '<stop offset="0%" stop-color="#212121"/><stop offset="100%" stop-color="#424242"/>'
    ),
    description:
      'Costum-rochie cu tăietură masculin-feminină. Modernitate și putere pentru orice ocazie.',
    tags: {
      eventTypes: ['theater_premiere', 'cocktail', 'restaurant_date'],
      styleMoods: ['modern_minimalist'],
      silhouettes: ['elegant_tailored'],
      structures: ['elegant_structure'],
      details: ['minimal_finishes']
    },
    price_range: 'Premium'
  },
  {
    id: 'zestal-010',
    name: 'Vis de Nuntă',
    collection: 'Colecția Eternitate',
    imageUrl: gradientPlaceholder(
      '<stop offset="0%" stop-color="#fffde7"/><stop offset="100%" stop-color="#fff9c4"/>'
    ),
    description:
      'Rochie de invitată la nuntă cu broderii florale și talie marcată. Eleganță festivă.',
    tags: {
      eventTypes: ['wedding_guest'],
      styleMoods: ['feminine_romantic', 'elegant_regal'],
      silhouettes: ['sculpted_waist'],
      structures: ['light_delicate'],
      details: ['embroidery', 'pearls']
    },
    price_range: 'Luxury'
  },
  {
    id: 'zestal-011',
    name: 'Avangardă Urbană',
    collection: 'Colecția Avangardă',
    imageUrl: gradientPlaceholder(
      '<stop offset="0%" stop-color="#37474f"/><stop offset="100%" stop-color="#546e7a"/>'
    ),
    description:
      'Rochie asimetrică cu detalii arhitecturale. Artă purtabilă pentru vernisaje și evenimente culturale.',
    tags: {
      eventTypes: ['vernissage', 'theater_premiere'],
      styleMoods: ['dramatic_artistic', 'statement_couture'],
      silhouettes: ['statement_relaxed'],
      structures: ['structured_sculptural'],
      details: ['statement_sleeves', 'minimal_finishes']
    },
    price_range: 'Couture'
  },
  {
    id: 'zestal-012',
    name: 'Seducție Clasică',
    collection: 'Colecția Eternitate',
    imageUrl: gradientPlaceholder(
      '<stop offset="0%" stop-color="#1a0a0a"/><stop offset="100%" stop-color="#3d1515"/>'
    ),
    description:
      'Rochie midi cu decolteu elegant și talie sculptată. Clasic reinventat pentru cine romantice.',
    tags: {
      eventTypes: ['romantic_dinner', 'theater_premiere'],
      styleMoods: ['elegant_regal', 'feminine_romantic'],
      silhouettes: ['sculpted_waist'],
      structures: ['elegant_structure'],
      details: ['stones', 'pearls']
    },
    price_range: 'Luxury'
  },
  {
    id: 'zestal-013',
    name: 'Libertate Couture',
    collection: 'Colecția Avangardă',
    imageUrl: gradientPlaceholder(
      '<stop offset="0%" stop-color="#e8f5e9"/><stop offset="100%" stop-color="#a5d6a7"/>'
    ),
    description:
      'Rochie maxi fluidă cu mâneci statement. Libertate și eleganță pentru ocazii speciale.',
    tags: {
      eventTypes: ['special_occasion', 'cocktail'],
      styleMoods: ['statement_couture', 'feminine_romantic'],
      silhouettes: ['fluid_silhouette'],
      structures: ['fluid_movement'],
      details: ['statement_sleeves', 'embroidery']
    },
    price_range: 'Premium'
  }
]
