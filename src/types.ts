export interface Coordinates {
  lat: number
  lng: number
}

export interface Listing {
  id: number
  title: string
  type: string
  area: string
  rent: number
  beds: number
  baths: number
  description: string
  amenities: string[]
  phone?: string
  created?: number
}

export type Screen = 'find' | 'saved' | 'list' | 'safety'
