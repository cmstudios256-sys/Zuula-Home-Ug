import type { Listing } from '../types'
import { supabase } from '../lib/supabase'

type ListingRow = {
  id: string
  owner_id?: string
  title: string
  type: string
  area: string
  rent: number
  beds: number
  baths: number
  description: string
  amenities: string[] | null
  phone_e164: string
  status: Listing['status']
  created_at: string
}

const listingColumns = 'id, title, type, area, rent, beds, baths, description, amenities, phone_e164, status, created_at'

function fromRow(row: ListingRow): Listing {
  return {
    id: row.id,
    ownerId: row.owner_id,
    title: row.title,
    type: row.type,
    area: row.area,
    rent: Number(row.rent),
    beds: row.beds,
    baths: row.baths,
    description: row.description,
    amenities: row.amenities ?? [],
    phone: row.phone_e164.replace(/^\+/, ''),
    status: row.status,
    created: Date.parse(row.created_at),
  }
}

function requireClient() {
  if (!supabase) throw new Error('The listings service is not configured.')
  return supabase
}

export async function fetchPublishedListings(): Promise<Listing[]> {
  const { data, error } = await requireClient()
    .from('listings')
    .select(listingColumns)
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(100)
  if (error) throw error
  return (data as ListingRow[]).map(fromRow)
}

export async function fetchLandlordListings(ownerId: string): Promise<Listing[]> {
  const { data, error } = await requireClient()
    .from('listings')
    .select(listingColumns)
    .eq('owner_id', ownerId)
    .order('created_at', { ascending: false })
    .limit(100)
  if (error) throw error
  return (data as ListingRow[]).map(fromRow)
}

export async function submitListing(input: Omit<Listing, 'id' | 'created' | 'status' | 'ownerId'>, ownerId: string): Promise<Listing> {
  const { data, error } = await requireClient()
    .from('listings')
    .insert({
      owner_id: ownerId,
      title: input.title,
      type: input.type,
      area: input.area,
      rent: input.rent,
      beds: input.beds,
      baths: input.baths,
      description: input.description,
      amenities: input.amenities,
      phone_e164: input.phone?.startsWith('+') ? input.phone : `+${input.phone}`,
      status: 'pending',
    })
    .select(listingColumns)
    .single()
  if (error) throw error
  return fromRow(data as ListingRow)
}

export async function fetchPendingListings(): Promise<Listing[]> {
  const { data, error } = await requireClient()
    .from('listings')
    .select(listingColumns)
    .eq('status', 'pending')
    .order('created_at', { ascending: true })
    .limit(100)
  if (error) throw error
  return (data as ListingRow[]).map(fromRow)
}

export async function reviewListing(id: string | number, status: 'published' | 'rejected'): Promise<void> {
  const { data, error } = await requireClient()
    .from('listings')
    .update({ status })
    .eq('id', id)
    .eq('status', 'pending')
    .select('id')
    .maybeSingle()
  if (error) throw error
  if (!data) throw new Error('This listing is no longer waiting for review.')
}
