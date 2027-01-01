# Zuula Home Uganda

Responsive rental marketplace preview for Uganda, built with Vue 3,
TypeScript, and Vite.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build` and preview it with
`npm run preview`.

## Current preview scope

- Browse example listings in Ugandan areas and UGX
- Filter by area, property type, rent, and bedrooms
- Explore approximate listing locations on a Leaflet map
- Save example homes and compare saved listings
- Draft a listing and preview it locally
- Review basic rental safety guidance

Listings are sample data. Property visuals are illustrations and map
pins are approximate. Saved homes and listing drafts use this
browser's local storage. Landlord contact, listing reports, accounts,
moderation, uploads, and backend persistence are not connected.

## Project layout

- `src/App.vue` — application screens and interactions
- `src/data.ts` — sample listings and Uganda area data
- `src/types.ts` — shared TypeScript types
- `src/style.css` — responsive design system and layout
- `public/zuula-home-logo.png` — Zuula Home brand mark used in the app
- `archive/zuula-home-static.html` — original standalone prototype
- `Zuula_Home_Uganda_Comprehensive_Project_Report.md` — product handover

