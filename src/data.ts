import type { Coordinates, Listing } from './types'

export const areaDistricts: Record<string, string> = {
  Kira: 'Wakiso',
  Najjera: 'Wakiso',
  Kyaliwajjala: 'Wakiso',
  Nansana: 'Wakiso',
  Kyengera: 'Wakiso',
  Kasangati: 'Wakiso',
  Bweyogerere: 'Wakiso',
  Ntinda: 'Kampala',
  Bukoto: 'Kampala',
  Kololo: 'Kampala',
  'Mukono Town': 'Mukono',
  'Jinja City': 'Jinja',
  'Mbarara City': 'Mbarara',
  'Gulu City': 'Gulu',
  'Mbale City': 'Mbale',
  'Masaka City': 'Masaka',
}

export const areaCoordinates: Record<string, Coordinates> = {
  Kira: { lat: 0.397, lng: 32.639 },
  Najjera: { lat: 0.372, lng: 32.625 },
  Kyaliwajjala: { lat: 0.379, lng: 32.645 },
  Nansana: { lat: 0.364, lng: 32.528 },
  Kyengera: { lat: 0.296, lng: 32.503 },
  Kasangati: { lat: 0.436, lng: 32.603 },
  Bweyogerere: { lat: 0.35, lng: 32.664 },
  Ntinda: { lat: 0.354, lng: 32.613 },
  Bukoto: { lat: 0.35, lng: 32.597 },
  Kololo: { lat: 0.33, lng: 32.593 },
  'Mukono Town': { lat: 0.353, lng: 32.755 },
  'Jinja City': { lat: 0.424, lng: 33.204 },
  'Mbarara City': { lat: -0.607, lng: 30.655 },
  'Gulu City': { lat: 2.775, lng: 32.299 },
  'Mbale City': { lat: 1.075, lng: 34.175 },
  'Masaka City': { lat: -0.334, lng: 31.734 },
}

export const dailyPlaces: Record<string, Coordinates> = {
  'Kampala city centre': { lat: 0.314, lng: 32.581 },
  'Makerere University': { lat: 0.335, lng: 32.568 },
  Nakawa: { lat: 0.333, lng: 32.618 },
  ...areaCoordinates,
}

export const propertyTypes = [
  'Single room',
  'Self-contained room',
  'Studio / bedsitter',
  'Apartment',
  'House',
  'Hostel',
  'Commercial space',
]

export const amenityOptions = [
  'Water',
  'Electricity',
  'Security guard',
  'Parking',
  'Internet',
  'Garden',
  'Fence',
  'Backup generator',
]

const listing = (
  id: number,
  title: string,
  type: string,
  area: string,
  rent: number,
  beds: number,
  baths: number,
  amenities: number[],
  description: string,
): Listing => ({
  id,
  title,
  type,
  area,
  rent,
  beds,
  baths,
  description,
  amenities: amenities.map((index) => amenityOptions[index]),
})

export const sampleListings: Listing[] = [
  listing(1, '2 bedroom apartment', 'Apartment', 'Kira', 450000, 2, 1, [0, 1, 3, 6], 'Upstairs unit in a small walled block, with a sitting room and fitted kitchen sink.'),
  listing(2, 'Self-contained single room', 'Self-contained room', 'Najjera', 250000, 1, 1, [0, 1, 6], 'Tiled room with its own bathroom inside a shared compound.'),
  listing(3, 'Modern studio', 'Studio / bedsitter', 'Ntinda', 600000, 1, 1, [0, 1, 2, 3, 4], 'Open-plan studio with a kitchenette, a short walk from shops and taxis.'),
  listing(4, '3 bedroom family house', 'House', 'Kyaliwajjala', 1200000, 3, 2, [0, 1, 3, 5, 6], 'Standalone house with its own gate, compound and space for two cars.'),
  listing(5, 'Furnished 2 bedroom apartment', 'Apartment', 'Bukoto', 1800000, 2, 2, [0, 1, 2, 3, 4, 7], 'Furnished flat with a balcony and standby power for the whole block.'),
  listing(6, 'Single room', 'Single room', 'Nansana', 120000, 1, 0, [0, 1], 'Simple room with shared toilet and bathroom in the compound.'),
  listing(7, 'Student hostel room', 'Hostel', 'Mukono Town', 300000, 1, 1, [0, 1, 2, 4], 'Room for one student, with a study desk and a guarded entrance.'),
  listing(8, 'Shop on a busy road', 'Commercial space', 'Jinja City', 700000, 0, 1, [0, 1, 2], 'Ground floor shop with roller shutter and street frontage.'),
]
