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

## Preview and connected marketplace mode

- Browse example listings in Ugandan areas and UGX when no backend is configured
- Filter by area, property type, rent, and bedrooms
- Explore approximate listing locations on a Leaflet map
- Save example homes and compare saved listings
- Draft a listing and preview it locally, or submit it to a configured backend for review
- Review basic rental safety guidance

Without Supabase credentials, listings are sample data. With a Supabase
project configured, the app reads published listings, gives landlords an
email/password account, stores submissions in a private review queue, and
lets an admin publish or reject them. Published listings include the
landlord phone number for direct calls and WhatsApp. Landlord identity and
phone numbers are not independently verified; the UI says so. Listing
reports, image uploads, phone OTP, and a hosted admin provisioning flow are
not part of this first connected slice. Property visuals remain area
illustrations and map pins remain approximate.

## Connect Supabase

1. Create a Supabase project.
2. Run `supabase/migrations/202701010001_marketplace.sql` in the project
   SQL Editor. It creates the landlord profiles, listings, moderation
   statuses, and row-level security policies.
3. Copy `.env.example` to `.env.local`, then fill in the project URL and
   publishable key from the Supabase Connect dialog.
4. Run `npm run dev`. Create a landlord account from **List my property**.
   If email confirmation is enabled, follow the email link before signing
   in.
5. To enable the review queue, sign in with the admin account you want to
   use, then promote that profile once in the SQL Editor:

   ```sql
   update public.profiles
   set role = 'admin'
   where id = (
     select id from auth.users where email = 'admin@example.com'
   );
   ```

The browser uses only the Supabase publishable key. Never put a secret or
`service_role` key in a `VITE_` variable or commit it. Database access is
protected by the migration's row-level policies: landlords can submit and
view their own queue, while renters can read published listings.

The first connected path is intentionally narrow. A production launch still
needs a configured email sender, real listing photos, phone verification,
report handling, and a staffed moderation process.

## Project layout

- `src/App.vue` — application screens and interactions
- `src/data.ts` — sample listings and Uganda area data
- `src/types.ts` — shared TypeScript types
- `src/style.css` — responsive design system and layout
- `public/zuula-home-logo.png` — Zuula Home brand mark used in the app
- `archive/zuula-home-static.html` — original standalone prototype
- `Zuula_Home_Uganda_Comprehensive_Project_Report.md` — product handover

