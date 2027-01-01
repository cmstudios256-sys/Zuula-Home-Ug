<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import type { Session } from '@supabase/supabase-js'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { amenityOptions, areaCoordinates, areaDistricts, dailyPlaces, propertyTypes, sampleListings } from './data'
import { isSupabaseConfigured, isSupabaseMisconfigured, supabase } from './lib/supabase'
import { fetchLandlordListings, fetchPendingListings, fetchPublishedListings, reviewListing, submitListing } from './services/listings'
import type { Coordinates, Listing, Screen } from './types'

const readStorage = <T,>(key: string, fallback: T): T => {
  try {
    const value = localStorage.getItem(key)
    return value ? (JSON.parse(value) as T) : fallback
  } catch {
    return fallback
  }
}

const persist = (key: string, value: unknown): boolean => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

const screen = ref<Screen>('find')
const ownListings = ref<Listing[]>(readStorage('zuula-mine', []))
const savedIds = ref<Array<number | string>>(readStorage('zuula-saved', []))
const publishedListings = ref<Listing[]>([])
const isListingsLoading = ref(isSupabaseConfigured)
const pendingListings = ref<Listing[]>([])
const currentSession = ref<Session | null>(null)
const isAdmin = ref(false)
const authMode = ref<'sign-in' | 'sign-up'>('sign-in')
const authName = ref('')
const authEmail = ref('')
const authPassword = ref('')
const authBusy = ref(false)
const authMessage = ref('')
const authError = ref('')
const listingBusy = ref(false)
const listingMessage = ref('')
const listingLoadError = ref('')
const reviewBusyId = ref<string | number | null>(null)
const reviewMessage = ref('')
const reviewError = ref('')
const selected = ref<Listing | null>(null)
const previewMode = ref(false)
const statusMessage = ref('')
const formError = ref('')
const spot = ref<Coordinates | null>(null)
const dailyPlace = ref('')
const mapElement = ref<HTMLElement | null>(null)
const detailsDialog = ref<HTMLDialogElement | null>(null)
const sortBy = ref('new')
const filters = reactive({ area: '', type: '', maxRent: '', beds: '' })
const draftForm = reactive({ title: '', type: propertyTypes[0], area: 'Kira', rent: '', beds: '1', baths: '1', description: '', phone: '', amenities: [] as string[] })
const advanceMonths = ref(3)
const depositMonths = ref(1)

const allListings = computed(() => isSupabaseMisconfigured ? [] : isSupabaseConfigured ? publishedListings.value : [...ownListings.value, ...sampleListings])
const selectedDailyPlace = computed(() => dailyPlaces[dailyPlace.value] ?? null)
const savedListings = computed(() => savedIds.value.map((id) => allListings.value.find((item) => item.id === id)).filter((item): item is Listing => Boolean(item)))

function coordsFor(listing: Listing): Coordinates {
  const center = areaCoordinates[listing.area] ?? areaCoordinates.Kira
  const stableId = typeof listing.id === 'number' ? listing.id : [...listing.id].reduce((hash, character) => hash + character.charCodeAt(0), 0)
  const suffix = Math.abs(stableId) % 10
  return { lat: center.lat + ((suffix % 3) - 1) * 0.003, lng: center.lng + (suffix % 2 ? 0.003 : -0.003) }
}

function distanceKm(a: Coordinates, b: Coordinates): number {
  const lat = ((a.lat + b.lat) / 2) * (Math.PI / 180)
  const x = (b.lng - a.lng) * Math.cos(lat)
  const y = b.lat - a.lat
  return Math.sqrt(x * x + y * y) * 111.2
}

const visibleListings = computed(() => {
  const results = allListings.value.filter((item) => {
    if (screen.value === 'saved') return savedIds.value.includes(item.id)
    if (spot.value && distanceKm(spot.value, coordsFor(item)) > 5) return false
    if (filters.area && item.area !== filters.area) return false
    if (filters.type && item.type !== filters.type) return false
    if (filters.maxRent && item.rent > Number(filters.maxRent)) return false
    if (filters.beds && item.beds < Number(filters.beds)) return false
    return true
  })
  const place = selectedDailyPlace.value
  return results.sort((a, b) => {
    if (sortBy.value === 'low') return a.rent - b.rent
    if (sortBy.value === 'high') return b.rent - a.rent
    if (sortBy.value === 'near' && spot.value) return distanceKm(spot.value, coordsFor(a)) - distanceKm(spot.value, coordsFor(b))
    if (sortBy.value === 'work' && place) return distanceKm(place, coordsFor(a)) - distanceKm(place, coordsFor(b))
    const aCreated = a.created ?? (typeof a.id === 'number' ? a.id : 0)
    const bCreated = b.created ?? (typeof b.id === 'number' ? b.id : 0)
    return bCreated - aCreated
  })
})

const moveInTotal = computed(() => (Number(selected.value?.rent ?? 0) * (advanceMonths.value + depositMonths.value)))
const formattedRent = (amount: number) => `UGX ${amount.toLocaleString('en-UG')}`
const areaLabel = (area: string) => `${area}, ${areaDistricts[area] ?? 'Uganda'}`
const resultLabel = computed(() => `${screen.value === 'saved' ? 'Saved: ' : ''}${visibleListings.value.length} ${visibleListings.value.length === 1 ? 'home' : 'homes'}${screen.value === 'find' && spot.value ? ' within 5 km' : ''}`)

async function loadPublishedListings() {
  if (!isSupabaseConfigured) return
  isListingsLoading.value = true
  try {
    publishedListings.value = await fetchPublishedListings()
    listingLoadError.value = ''
  } catch {
    listingLoadError.value = 'Live homes could not load just now. Please try again in a moment.'
  } finally {
    isListingsLoading.value = false
  }
}

async function refreshAccountData(userId: string | null) {
  if (!supabase || !userId) {
    ownListings.value = []
    pendingListings.value = []
    isAdmin.value = false
    return
  }
  try {
    const [mine, profileResult] = await Promise.all([
      fetchLandlordListings(userId),
      supabase.from('profiles').select('role').eq('id', userId).maybeSingle(),
    ])
    if (profileResult.error) throw profileResult.error
    ownListings.value = mine
    isAdmin.value = profileResult.data?.role === 'admin'
    pendingListings.value = isAdmin.value ? await fetchPendingListings() : []
  } catch {
    listingMessage.value = 'Your account listings could not be loaded. Please refresh and try again.'
  }
}

async function submitAuth() {
  if (!supabase || authBusy.value) return
  authBusy.value = true
  authError.value = ''
  authMessage.value = ''
  try {
    if (authMode.value === 'sign-up') {
      const { data, error } = await supabase.auth.signUp({
        email: authEmail.value.trim(),
        password: authPassword.value,
        options: { data: { display_name: authName.value.trim() } },
      })
      if (error) throw error
      authMessage.value = data.session
        ? 'Your landlord account is ready. You can add your first home below.'
        : 'Check your email for a confirmation link, then sign in to add your home.'
      authMode.value = 'sign-in'
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email: authEmail.value.trim(), password: authPassword.value })
      if (error) throw error
      authPassword.value = ''
      authMessage.value = 'You are signed in. Your landlord workspace is ready.'
    }
  } catch {
    authError.value = authMode.value === 'sign-up'
      ? 'We could not create that account. Check the email and password, or try signing in.'
      : 'We could not sign you in. Check your email and password and try again.'
  } finally {
    authBusy.value = false
  }
}

async function signOut() {
  if (!supabase) return
  const { error } = await supabase.auth.signOut()
  if (error) authError.value = 'We could not sign you out just now. Please try again.'
  else {
    authMessage.value = ''
    authError.value = ''
    screen.value = 'find'
  }
}

async function moderateListing(listing: Listing, decision: 'published' | 'rejected') {
  if (!isAdmin.value) return
  reviewBusyId.value = listing.id
  reviewError.value = ''
  reviewMessage.value = ''
  try {
    await reviewListing(listing.id, decision)
    pendingListings.value = pendingListings.value.filter((item) => item.id !== listing.id)
    if (decision === 'published') await loadPublishedListings()
    await refreshAccountData(currentSession.value?.user.id ?? null)
    reviewMessage.value = decision === 'published' ? 'Listing approved and now visible to tenants.' : 'Listing rejected and returned to the landlord’s account.'
  } catch {
    reviewError.value = 'That review action did not save. Refresh the queue and try again.'
  } finally {
    reviewBusyId.value = null
  }
}

function chooseScreen(next: Screen) {
  if (next === 'review' && !isAdmin.value) return
  screen.value = next
  statusMessage.value = ''
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  if (next === 'find') nextTick(() => map?.invalidateSize())
}

function chooseArea() {
  spot.value = filters.area ? areaCoordinates[filters.area] ?? null : null
  if (spot.value) sortBy.value = 'near'
  else if (sortBy.value === 'near') sortBy.value = 'new'
  nextTick(() => {
    if (spot.value) map?.setView([spot.value.lat, spot.value.lng], 13)
    else map?.setView([0.36, 32.62], 7)
  })
}

function updateDailyPlace() {
  if (dailyPlace.value) sortBy.value = 'work'
  else if (sortBy.value === 'work') sortBy.value = 'new'
}

function exploreHomes() {
  document.querySelector('.results-heading')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}

function clearFilters() {
  filters.area = ''
  filters.type = ''
  filters.maxRent = ''
  filters.beds = ''
  spot.value = null
  sortBy.value = 'new'
  statusMessage.value = ''
  map?.setView([0.36, 32.62], 7)
}

function toggleSaved(listing: Listing) {
  savedIds.value = savedIds.value.includes(listing.id)
    ? savedIds.value.filter((id) => id !== listing.id)
    : [...savedIds.value, listing.id]
  persist('zuula-saved', savedIds.value)
}

function openListing(listing: Listing, preview = false) {
  selected.value = listing
  previewMode.value = preview
  statusMessage.value = ''
  nextTick(() => detailsDialog.value?.showModal())
}

function resetDraft() {
  Object.assign(draftForm, { title: '', type: propertyTypes[0], area: 'Kira', rent: '', beds: '1', baths: '1', description: '', phone: '', amenities: [] })
  formError.value = ''
}

async function submitDraft() {
  if (listingBusy.value) return
  const phone = draftForm.phone.replace(/[\s-]/g, '').match(/^(?:\+?256|0)(7\d{8})$/)
  if (draftForm.title.trim().length < 5 || draftForm.title.trim().length > 80 || draftForm.description.trim().length < 20) {
    formError.value = 'Use a title between 5 and 80 characters and a description of at least 20 characters.'
    return
  }
  if (!Number(draftForm.rent) || Number(draftForm.rent) < 1) {
    formError.value = 'Enter the monthly rent in UGX.'
    return
  }
  if (draftForm.beds === '' || draftForm.baths === '' || Number(draftForm.beds) < 0 || Number(draftForm.baths) < 0) {
    formError.value = 'Enter the number of bedrooms and bathrooms.'
    return
  }
  if (!phone) {
    formError.value = 'Enter a Ugandan mobile number, such as 07XX XXX XXX.'
    return
  }
  const listing: Listing = {
    id: Date.now(), created: Date.now(), title: draftForm.title.trim(), type: draftForm.type,
    area: draftForm.area, rent: Number(draftForm.rent), beds: Number(draftForm.beds),
    baths: Number(draftForm.baths), description: draftForm.description.trim(),
    phone: `256${phone[1]}`, amenities: [...draftForm.amenities],
  }
  if (isSupabaseConfigured) {
    const userId = currentSession.value?.user.id
    if (!userId) {
      formError.value = 'Sign in to submit a home for review.'
      return
    }
    listingBusy.value = true
    formError.value = ''
    try {
      const submitted = await submitListing({
        title: listing.title,
        type: listing.type,
        area: listing.area,
        rent: listing.rent,
        beds: listing.beds,
        baths: listing.baths,
        description: listing.description,
        amenities: listing.amenities,
        phone: listing.phone,
      }, userId)
      ownListings.value = [submitted, ...ownListings.value]
      resetDraft()
      listingMessage.value = 'Your home is submitted. It will appear in search after review.'
    } catch {
      formError.value = 'We could not submit this home. Check the details and try again.'
    } finally {
      listingBusy.value = false
    }
    return
  }
  openListing(listing, true)
}

function publishDraft() {
  if (!selected.value) return
  ownListings.value = [selected.value, ...ownListings.value]
  const stored = persist('zuula-mine', ownListings.value)
  detailsDialog.value?.close()
  selected.value = null
  resetDraft()
  clearFilters()
  chooseScreen('find')
  statusMessage.value = stored ? 'Your draft is saved on this device.' : 'Could not save this draft. It will remain until you close this page.'
}

function deleteDraft(listing: Listing) {
  ownListings.value = ownListings.value.filter((item) => item.id !== listing.id)
  persist('zuula-mine', ownListings.value)
  savedIds.value = savedIds.value.filter((id) => id !== listing.id)
  persist('zuula-saved', savedIds.value)
  detailsDialog.value?.close()
  selected.value = null
}

async function copyDetails(listing: Listing) {
  const text = `${listing.title}, ${areaLabel(listing.area)}: ${formattedRent(listing.rent)} / month`
  try {
    await navigator.clipboard.writeText(text)
    statusMessage.value = 'Property details copied.'
  } catch {
    statusMessage.value = text
  }
}

function useMyLocation() {
  if (!navigator.geolocation) {
    statusMessage.value = 'Choose an area or tap the map to search nearby.'
    return
  }
  statusMessage.value = 'Finding your location…'
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      filters.area = ''
      spot.value = { lat: coords.latitude, lng: coords.longitude }
      sortBy.value = 'near'
      map?.setView([coords.latitude, coords.longitude], 13)
      statusMessage.value = 'Showing homes near you.'
    },
    () => { statusMessage.value = 'Could not get your location. Choose an area or tap the map.' },
    { timeout: 10000 },
  )
}

let map: L.Map | null = null
let listingLayer: L.LayerGroup | null = null
let searchRadius: L.Circle | null = null
let stopAuthListener: (() => void) | null = null

function refreshMap() {
  if (!map || !listingLayer) return
  listingLayer.clearLayers()
  searchRadius?.remove()
  searchRadius = spot.value ? L.circle([spot.value.lat, spot.value.lng], { radius: 5000, color: '#1565c0', weight: 2, fillOpacity: 0.06, interactive: false }).addTo(map) : null
  for (const listing of visibleListings.value) {
    const marker = L.marker(coordsFor(listing), {
      icon: L.divIcon({ className: 'zuula-map-pin', html: `<span>${Math.round(listing.rent / 1000)}K</span>`, iconSize: [60, 34], iconAnchor: [30, 17] }),
      title: `${listing.title}, ${formattedRent(listing.rent)}`,
      alt: `${formattedRent(listing.rent)} per month, ${listing.title}, ${listing.area}. Open listing details.`,
    })
    marker.on('click', () => openListing(listing))
    marker.addTo(listingLayer)
  }
}

function setupMap() {
  if (!mapElement.value || map) return
  map = L.map(mapElement.value, { scrollWheelZoom: false }).setView([0.36, 32.62], 7)
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map)
  listingLayer = L.layerGroup().addTo(map)
  map.on('click', (event: L.LeafletMouseEvent) => {
    filters.area = ''
    spot.value = { lat: event.latlng.lat, lng: event.latlng.lng }
    sortBy.value = 'near'
    statusMessage.value = 'Showing homes within 5 km of the selected point.'
  })
  refreshMap()
}

watch([visibleListings, spot], refreshMap, { deep: true })
watch(screen, async (nextScreen) => {
  if (nextScreen === 'find') {
    await nextTick()
    setupMap()
    map?.invalidateSize()
  } else {
    map?.remove()
    map = null
    listingLayer = null
    searchRadius = null
  }
})
onMounted(async () => {
  await nextTick(setupMap)
  if (!supabase) return
  const { data: authData } = supabase.auth.onAuthStateChange((_event, session) => {
    currentSession.value = session
    window.setTimeout(() => void refreshAccountData(session?.user.id ?? null), 0)
  })
  stopAuthListener = () => authData.subscription.unsubscribe()
  const { data, error } = await supabase.auth.getSession()
  if (error) authError.value = 'We could not check your sign-in. Refresh the page and try again.'
  currentSession.value = data.session
  await Promise.all([
    loadPublishedListings(),
    refreshAccountData(data.session?.user.id ?? null),
  ])
})
onBeforeUnmount(() => {
  map?.remove()
  map = null
  stopAuthListener?.()
})
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <a class="brand" href="#top" aria-label="Zuula Home, home" @click.prevent="chooseScreen('find')">
        <img class="brand-logo" src="/zuula-home-logo.png" alt="" />
        <span>Zuula Home</span>
      </a>
      <nav class="main-nav" aria-label="Main navigation">
        <button :class="{ active: screen === 'find' }" :aria-current="screen === 'find' ? 'page' : undefined" @click="chooseScreen('find')">Find a home</button>
        <button :class="{ active: screen === 'saved' }" :aria-current="screen === 'saved' ? 'page' : undefined" @click="chooseScreen('saved')">Saved <span v-if="savedIds.length" class="nav-count">{{ savedIds.length }}</span></button>
        <button :class="{ active: screen === 'list' }" :aria-current="screen === 'list' ? 'page' : undefined" @click="chooseScreen('list')">List my property</button>
        <button :class="{ active: screen === 'safety' }" :aria-current="screen === 'safety' ? 'page' : undefined" @click="chooseScreen('safety')">Safety</button>
        <button v-if="isAdmin" :class="{ active: screen === 'review' }" :aria-current="screen === 'review' ? 'page' : undefined" @click="chooseScreen('review')">Review queue <span v-if="pendingListings.length" class="nav-count">{{ pendingListings.length }}</span></button>
      </nav>
      <button class="header-cta" @click="chooseScreen('list')">List a home <span aria-hidden="true">↗</span></button>
    </header>

    <main id="top">
      <p v-if="isSupabaseMisconfigured" class="backend-config-error" role="alert">Backend setup is incomplete. Add a valid Supabase project URL and publishable key. Live listings are unavailable until both values are set.</p>
      <section v-if="screen === 'find' || screen === 'saved'" class="browse-view">
        <div v-if="screen === 'find'" class="hero">
          <div class="hero-copy">
            <p class="eyebrow"><span class="eyebrow-dot"></span> Uganda, closer to home</p>
            <h1>Find your next home <span>directly.</span></h1>
            <p class="hero-subtitle">Explore places in the neighbourhoods you know. Connect with the landlord, without the runaround.</p>
            <div class="hero-proof"><span class="proof-icon">⌖</span><span>Start with a place you want to live</span></div>
          </div>
          <div class="hero-note"><span class="note-spark" aria-hidden="true">⌖</span><p><strong>Start with your neighbourhood.</strong><br />Compare rent and explore nearby places on the map.</p></div>
        </div>

        <section v-if="screen === 'find'" class="search-panel" aria-label="Search rental homes">
          <label class="search-field location-field"><span class="field-icon">⌖</span><span class="field-content"><span class="field-label">Neighbourhood</span><select v-model="filters.area" @change="chooseArea"><option value="">Everywhere in Uganda</option><option v-for="area in Object.keys(areaDistricts).sort()" :key="area" :value="area">{{ area }}, {{ areaDistricts[area] }}</option></select></span></label>
          <label class="search-field"><span class="field-icon">⌂</span><span class="field-content"><span class="field-label">Property type</span><select v-model="filters.type"><option value="">Any type</option><option v-for="type in propertyTypes" :key="type">{{ type }}</option></select></span></label>
          <label class="search-field"><span class="field-icon">UGX</span><span class="field-content"><span class="field-label">Monthly budget</span><select v-model="filters.maxRent"><option value="">Any budget</option><option v-for="amount in [200000, 300000, 500000, 800000, 1200000, 2000000]" :key="amount" :value="amount">Up to {{ formattedRent(amount) }}</option></select></span></label>
          <label class="search-field"><span class="field-icon">▤</span><span class="field-content"><span class="field-label">Bedrooms</span><select v-model="filters.beds"><option value="">Any number</option><option value="1">1 or more</option><option value="2">2 or more</option><option value="3">3 or more</option></select></span></label>
          <button class="search-submit" @click="exploreHomes">Explore homes <span aria-hidden="true">→</span></button>
        </section>

        <div v-if="screen === 'find'" class="map-tools">
          <label class="daily-place"><span>Near my daily place</span><select v-model="dailyPlace" @change="updateDailyPlace"><option value="">Choose a destination</option><option v-for="name in Object.keys(dailyPlaces)" :key="name" :value="name">{{ name }}</option></select></label>
          <div class="map-actions"><button class="quiet-button" @click="useMyLocation"><span aria-hidden="true">◎</span> Use my location</button><button class="quiet-button" @click="clearFilters">Clear search</button></div>
        </div>
        <p v-if="statusMessage" class="live-message" role="status">{{ statusMessage }}</p>
        <p v-if="listingLoadError" class="live-message error-message" role="alert">{{ listingLoadError }}</p>

        <div :class="['discovery-layout', { 'saved-layout': screen === 'saved' }]">
          <aside v-if="screen === 'find'" class="map-panel" aria-label="Map search">
            <div class="map-panel-heading"><div><span class="map-kicker">THE NEIGHBOURHOOD VIEW</span><h2>See where life could take you.</h2></div><span class="map-live-dot" aria-hidden="true"></span></div>
            <div ref="mapElement" class="map-canvas" role="region" aria-label="Interactive map of example rental homes in Uganda. Select a price marker for details."></div>
            <p class="map-disclaimer">{{ isSupabaseConfigured ? 'Listing pins show approximate neighbourhood locations, not exact addresses.' : 'Example homes only. Pins show approximate area locations, not exact addresses.' }}</p>
          </aside>
          <section class="results-area" :aria-label="screen === 'saved' ? 'Saved rental homes' : 'Rental home results'">
            <div class="results-heading">
              <div><p class="eyebrow">{{ screen === 'saved' ? 'Your shortlist' : 'Around the places you know' }}</p><h2>{{ screen === 'saved' ? 'Saved homes' : 'Homes to explore' }}</h2><p class="results-count" aria-live="polite">{{ resultLabel }}</p></div>
              <label class="sort-select"><span>Sort by</span><select v-model="sortBy"><option value="new">Recently added</option><option v-if="screen === 'find'" value="near">Nearest</option><option v-if="screen === 'find'" value="work">Closest to daily place</option><option value="low">Lowest rent</option><option value="high">Highest rent</option></select></label>
            </div>

            <div v-if="visibleListings.length" class="listing-grid">
              <article v-for="(listing, index) in visibleListings" :key="listing.id" class="listing-card">
                <button class="listing-open" @click="openListing(listing)">
                  <div class="property-art" :class="`art-${index % 4}`" aria-hidden="true"><span class="art-tag">Area illustration · {{ listing.area }}</span><div class="art-sun"></div><div class="art-building"><i v-for="n in 8" :key="n"></i></div><div class="art-ground"></div><span class="art-location">{{ listing.type }}</span></div>
                  <div class="listing-info"><div class="listing-meta"><span>{{ areaLabel(listing.area) }}</span><span class="listing-dot"></span><span>{{ listing.beds }} {{ listing.beds === 1 ? 'bed' : 'beds' }}</span></div><h3>{{ listing.title }}</h3><p class="listing-description">{{ listing.description }}</p><div class="listing-bottom"><p class="listing-price">{{ formattedRent(listing.rent) }} <span>/ month</span></p><span class="sample-label">{{ listing.status === 'published' ? 'Published' : listing.created ? 'Your draft' : 'Example' }}</span></div></div>
                </button>
                <button class="save-button" :aria-pressed="savedIds.includes(listing.id)" :aria-label="savedIds.includes(listing.id) ? 'Remove from saved homes' : 'Save home'" @click="toggleSaved(listing)"><span aria-hidden="true">{{ savedIds.includes(listing.id) ? '♥' : '♡' }}</span></button>
              </article>
            </div>
            <div v-else-if="isListingsLoading && screen === 'find'" class="empty-state" role="status"><span class="empty-icon">⌖</span><h3>Finding homes around Uganda…</h3><p>Loading the latest published listings.</p></div>
            <div v-else class="empty-state"><span class="empty-icon">⌂</span><h3>{{ screen === 'saved' ? 'Your shortlist is waiting.' : 'No homes match just yet.' }}</h3><p>{{ screen === 'saved' ? 'Save a home to keep it close while you decide.' : 'Try another area or loosen one of your filters.' }}</p><button class="quiet-button" @click="screen === 'saved' ? chooseScreen('find') : clearFilters()">{{ screen === 'saved' ? 'Explore homes' : 'Clear filters' }}</button></div>
            <div v-if="screen === 'saved' && savedListings.length > 1" class="compare-panel"><div><p class="eyebrow">Take a closer look</p><h3>Compare your saved homes</h3></div><div class="compare-list"><div v-for="item in savedListings" :key="item.id"><span>{{ item.title }}</span><strong>{{ formattedRent(item.rent) }}</strong><small>{{ item.beds }} beds · {{ item.area }}</small></div></div></div>
          </section>
        </div>
      </section>

      <section v-else-if="screen === 'list'" class="form-page">
        <section v-if="isSupabaseConfigured && !currentSession" class="account-panel">
          <p class="eyebrow"><span class="eyebrow-dot"></span> Landlord account</p>
          <h1>{{ authMode === 'sign-up' ? 'Create your landlord account.' : 'Welcome back.' }}</h1>
          <p class="account-intro">Sign in to submit a home for review and keep track of its status.</p>
          <form class="account-form" @submit.prevent="submitAuth">
            <label v-if="authMode === 'sign-up'" class="form-control">Your name<input v-model="authName" autocomplete="name" maxlength="100" required /></label>
            <label class="form-control">Email address<input v-model="authEmail" type="email" autocomplete="email" required /></label>
            <label class="form-control">Password<input v-model="authPassword" type="password" :autocomplete="authMode === 'sign-up' ? 'new-password' : 'current-password'" minlength="8" required /></label>
            <p v-if="authError" class="form-error" role="alert">{{ authError }}</p>
            <p v-if="authMessage" class="live-message" role="status">{{ authMessage }}</p>
            <button class="search-submit" type="submit" :disabled="authBusy">{{ authBusy ? 'Please wait…' : authMode === 'sign-up' ? 'Create account' : 'Sign in' }}</button>
          </form>
          <button class="text-action account-switch" type="button" @click="authMode = authMode === 'sign-up' ? 'sign-in' : 'sign-up'; authError = ''; authMessage = ''">{{ authMode === 'sign-up' ? 'Already have an account? Sign in' : 'New to Zuula? Create a landlord account' }}</button>
        </section>
        <template v-else>
        <div class="form-intro"><p class="eyebrow"><span class="eyebrow-dot"></span> For landlords</p><h1>Put your place <span>on the map.</span></h1><p>{{ isSupabaseConfigured ? 'Submit a clear listing for review. Approved homes become visible to renters.' : 'This is the local preview. Draft listings stay in this browser until a backend is connected.' }}</p><div v-if="isSupabaseConfigured" class="account-session"><span>Signed in as {{ currentSession?.user.email }}</span><button class="text-action" type="button" @click="signOut">Sign out</button></div><div v-else class="form-step"><span>01</span><span>Property details</span><div></div><span>Preview</span></div></div>
        <div class="form-workspace">
        <form class="property-form" @submit.prevent="submitDraft">
          <div class="form-section-head"><span class="section-number">01</span><div><h2>Tell us about the place</h2><p>Start with the details tenants need to make a good choice.</p></div></div>
          <label class="form-control full-width">Listing title<input v-model="draftForm.title" required minlength="5" maxlength="80" placeholder="e.g. 2 bedroom apartment in Kira" /></label>
          <div class="form-row"><label class="form-control">Property type<select v-model="draftForm.type"><option v-for="type in propertyTypes" :key="type">{{ type }}</option></select></label><label class="form-control">Neighbourhood<select v-model="draftForm.area"><option v-for="area in Object.keys(areaDistricts).sort()" :key="area">{{ area }}</option></select></label></div>
          <div class="form-row"><label class="form-control">Monthly rent <span class="input-with-prefix"><span>UGX</span><input v-model="draftForm.rent" type="number" min="1" max="100000000" step="1" required placeholder="450000" /></span></label><label class="form-control">Bedrooms<input v-model="draftForm.beds" type="number" min="0" max="30" step="1" required /></label><label class="form-control">Bathrooms<input v-model="draftForm.baths" type="number" min="0" max="30" step="1" required /></label></div>
          <label class="form-control full-width">Description<textarea v-model="draftForm.description" required minlength="20" rows="4" maxlength="2000" placeholder="Share the details that help someone picture living here."></textarea></label>
          <fieldset class="amenity-fieldset"><legend>Amenities</legend><label v-for="amenity in amenityOptions" :key="amenity" class="amenity-option"><input v-model="draftForm.amenities" type="checkbox" :value="amenity" /><span>{{ amenity }}</span></label></fieldset>
          <label class="form-control full-width">Ugandan mobile number<input v-model="draftForm.phone" type="tel" required placeholder="+256 7XX XXX XXX" /></label>
          <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
          <div class="form-submit-row"><p>{{ isSupabaseConfigured ? 'Submitted homes stay private until an admin approves them. Phone numbers are not independently verified.' : 'Listings in this preview are stored only in your browser.' }}</p><button class="search-submit" type="submit" :disabled="listingBusy">{{ listingBusy ? 'Submitting…' : isSupabaseConfigured ? 'Submit for review' : 'Preview listing' }} <span aria-hidden="true">→</span></button></div>
        </form>
        <aside v-if="isSupabaseConfigured" class="landlord-listings">
          <div class="form-section-head"><span class="section-number">02</span><div><h2>Your listings</h2><p>Track what is waiting for review and what renters can see.</p></div></div>
          <p v-if="listingMessage" class="live-message" role="status">{{ listingMessage }}</p>
          <p v-if="!ownListings.length" class="account-intro">You have not submitted a home yet.</p>
          <article v-for="listing in ownListings" :key="listing.id" class="landlord-listing-row"><div><strong>{{ listing.title }}</strong><span>{{ areaLabel(listing.area) }} · {{ formattedRent(listing.rent) }} / month</span></div><span class="listing-status" :class="`status-${listing.status}`">{{ listing.status }}</span></article>
        </aside>
        </div>
        </template>
      </section>

      <section v-else-if="screen === 'review' && isAdmin" class="review-page">
        <div class="safety-intro"><p class="eyebrow"><span class="eyebrow-dot"></span> Zuula operations</p><h1>Review homes <span>carefully.</span></h1><p>Check that the details are clear and the person submitting the listing can show they are allowed to rent the property.</p></div>
        <p v-if="reviewMessage" class="live-message" role="status">{{ reviewMessage }}</p><p v-if="reviewError" class="form-error" role="alert">{{ reviewError }}</p>
        <div v-if="pendingListings.length" class="review-list">
          <article v-for="listing in pendingListings" :key="listing.id" class="review-card"><div class="review-card-heading"><div><p class="listing-meta">{{ areaLabel(listing.area) }} · {{ listing.type }}</p><h2>{{ listing.title }}</h2><p class="listing-price">{{ formattedRent(listing.rent) }} / month</p></div><span class="listing-status status-pending">Pending review</span></div><p class="review-description">{{ listing.description }}</p><p class="review-contact">Landlord contact: <a :href="`tel:+${listing.phone}`">+{{ listing.phone }}</a></p><div class="review-actions"><button class="search-submit" :disabled="reviewBusyId === listing.id" @click="moderateListing(listing, 'published')">Approve listing</button><button class="secondary-action" :disabled="reviewBusyId === listing.id" @click="moderateListing(listing, 'rejected')">Reject</button></div></article>
        </div>
        <div v-else class="empty-state"><span class="empty-icon">✓</span><h2>No homes are waiting for review.</h2><p>New landlord submissions will appear here.</p></div>
      </section>
      <section v-else class="safety-page">
        <div class="safety-intro"><p class="eyebrow"><span class="eyebrow-dot"></span> A little care goes a long way</p><h1>Rent with <span>care.</span></h1><p>Take time to check a place and the person offering it. A good home search should feel clear from the first conversation.</p></div>
        <div class="safety-grid"><article><span class="safety-number">01</span><span class="safety-icon">⌂</span><h2>View before you pay</h2><p>Visit the property in person. Don’t send a deposit or “booking fee” to hold a place you haven’t seen.</p></article><article><span class="safety-number">02</span><span class="safety-icon">✓</span><h2>Check who you’re dealing with</h2><p>Ask for proof that the person owns the property or may let it. The LC1 office can help you confirm.</p></article><article><span class="safety-number">03</span><span class="safety-icon">≡</span><h2>Put it in writing</h2><p>Agree rent, deposit, months paid in advance, utilities and notice period, and keep a signed copy and receipts.</p></article></div>
      </section>
    </main>

    <footer class="site-footer"><a class="brand footer-brand" href="#top" aria-label="Zuula Home, home" @click.prevent="chooseScreen('find')"><img class="brand-logo" src="/zuula-home-logo.png" alt="" /><span>Zuula Home</span></a><span>Find your next home directly.</span><span>{{ isSupabaseConfigured ? 'Live listings · Landlord identity not independently verified' : 'Preview · Example listings · Landlords not verified' }}</span></footer>

    <dialog ref="detailsDialog" class="details-dialog" @close="selected = null">
      <template v-if="selected">
        <button class="dialog-close" aria-label="Close property details" @click="detailsDialog?.close()">×</button>
        <div class="dialog-visual property-art art-0" aria-hidden="true"><span class="art-tag">Area illustration · {{ selected.area }}</span><div class="art-sun"></div><div class="art-building"><i v-for="n in 8" :key="n"></i></div><div class="art-ground"></div><span class="art-location">{{ selected.type }}</span></div>
        <p class="dialog-location">{{ areaLabel(selected.area) }} <span>·</span> {{ selected.beds }} beds <span>·</span> {{ selected.baths }} baths</p>
        <h2>{{ selected.title }}</h2><p class="dialog-price">{{ formattedRent(selected.rent) }} <span>/ month</span></p><p class="dialog-description">{{ selected.description }}</p>
        <div class="dialog-amenities"><h3>Amenities</h3><div><span v-for="amenity in selected.amenities" :key="amenity">{{ amenity }}</span><span v-if="!selected.amenities.length">None listed</span></div></div>
        <div v-if="previewMode" class="dialog-actions"><button class="search-submit" @click="publishDraft">Save listing on this device <span aria-hidden="true">→</span></button></div>
        <template v-else><div class="move-in"><h3>Plan your move-in costs</h3><div class="move-in-controls"><label>Months in advance<select v-model.number="advanceMonths"><option v-for="months in [1, 2, 3, 6, 12]" :key="months" :value="months">{{ months }}</option></select></label><label>Deposit in months<select v-model.number="depositMonths"><option v-for="months in [0, 1, 2]" :key="months" :value="months">{{ months }}</option></select></label></div><strong>{{ formattedRent(moveInTotal) }}</strong><p>Ask the landlord for the actual terms. Utilities are not included.</p></div>
          <div class="dialog-actions"><template v-if="selected.phone"><a class="search-submit" :href="`tel:+${selected.phone}`">Call landlord <span aria-hidden="true">↗</span></a><a class="secondary-action" :href="`https://wa.me/${selected.phone}`" target="_blank" rel="noopener">WhatsApp</a></template><template v-else><button class="search-submit" @click="statusMessage = 'This example listing has no landlord contact.'">Contact landlord <span aria-hidden="true">↗</span></button></template><button class="secondary-action" @click="copyDetails(selected)">Copy details</button><button v-if="selected.created && !isSupabaseConfigured" class="text-action danger-action" @click="deleteDraft(selected)">Delete draft</button><button v-else class="text-action" @click="statusMessage = 'Listing reports are not connected yet. No report was sent.'">Report listing</button></div>
          <p v-if="statusMessage" class="live-message" role="status">{{ statusMessage }}</p>
          <details class="viewing-checklist"><summary>What to check at a viewing</summary><ul><li>Water runs from the taps</li><li>Power meter or sharing terms are clear</li><li>No flood or damp marks</li><li>Road is passable when it rains</li><li>Doors, windows and gate lock</li><li>Toilet flushes and drains</li></ul></details>
        </template>
      </template>
    </dialog>
  </div>
</template>
