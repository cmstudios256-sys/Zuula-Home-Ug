# Zuula Home Uganda --- Comprehensive Project Handover Report

**Product:** Zuula Home Uganda\
**Tagline:** Find Your Next Home Directly.\
**Category:** Uganda-focused rental marketplace / PropTech\
**Current target:** Responsive web application\
**Current frontend:** Vue 3 + TypeScript + Vite\
**Design workflow:** Google Stitch\
**AI-assisted implementation direction:** Google Antigravity (Cursor may
also be used)\
**Purpose:** Give another AI assistant enough context to continue
product planning, design, architecture, and implementation without
making the founder repeat the project's history.

------------------------------------------------------------------------

## 1. Executive summary

Zuula Home Uganda is a rental marketplace, beginning with a responsive
web application, that helps tenants find rental properties in the exact
Ugandan areas where they want to live and connect directly with
landlords, without relying on brokers or middlemen.

The problem identified by the founder is that tenants in Uganda often
struggle to discover available rentals in their preferred
neighbourhoods. They may depend on brokers, property finders, informal
contacts, or physically moving from one area to another. Intermediaries
can charge additional fees or increase the cost of finding a house.
Tenants may also lack reliable information about a property's rent,
condition, location, amenities, availability, and landlord.

Zuula's proposed solution is a location-first rental marketplace:

-   Tenants select a region, district, town, or neighbourhood.
-   They browse properties available in that area.
-   Landlords create accounts and publish property listings.
-   Listings include descriptions, rent, location, amenities,
    photographs, and optional short video tours.
-   Tenants contact landlords directly by phone, WhatsApp, or eventually
    in-app messaging.
-   Trust features such as phone verification, landlord verification,
    listing moderation, and user reports help reduce fraud.

The product is a property marketplace, not a general social network.
Photos and videos support property evaluation; the primary goal is to
help a tenant find a suitable rental and contact the responsible
landlord directly.

**Core promise:** Find Your Next Home Directly.

### Current implementation update --- 2 January 2027

The founder has changed the current implementation direction to a
responsive Vue 3 and TypeScript web application. The previous Flutter
direction below is historical and is superseded for the current phase.
Whether to build native mobile apps later remains open.

The repository contains the Vue 3 and TypeScript web app and a first
connected marketplace path built against Supabase. With backend
credentials configured, landlords can create email/password accounts and
submit listings into a private review queue; an explicitly promoted admin
can approve or reject them; tenants can browse published listings and
contact the submitted phone number directly. Without credentials, the app
continues to run as a clearly labelled local preview. No hosted Supabase
project or production credentials are included in the repository.

### Current site/report alignment

The current site implements these parts of the preview and connected
marketplace scope:

-   Uganda area examples and UGX rent display
-   Browse and filter example listings by area, type, rent, and bedrooms
-   Property detail previews, saved homes, and saved-home comparison
-   Approximate map exploration and current-location search
-   Local landlord draft creation and preview when no backend is configured
-   Supabase-backed landlord sign-in and listing submission when configured
-   Row-level security for private pending listings and public published listings
-   An admin-only review queue for publishing or rejecting submissions
-   Direct phone and WhatsApp contact on published listings
-   Basic rental safety guidance

These MVP requirements are still outstanding and must not be implied as
live services:

-   Phone OTP verification and verified landlord identity
-   Genuine listing inventory, property photos/video, and precise
    property coordinates
-   A provisioned production backend, availability management, and a staffed moderation process
-   Connected listing reports, photo uploads, and complete admin tools
-   Pagination, production analytics, notifications, and deployment

The app uses sample listings when backend credentials are absent. Listing
visuals remain area illustrations and map pins remain approximate in both
modes. Published landlord phone numbers are contactable but are not
independently verified. Keep these disclosures until the corresponding
data and trust services are in place.

------------------------------------------------------------------------

## 2. Problem and opportunity

### Tenant problems

1.  Finding all available rentals in a specific neighbourhood is
    difficult.
2.  Tenants may depend on brokers or informal property finders.
3.  Broker/intermediary charges can add to the cost of renting.
4.  Property details are often incomplete or scattered across social
    media, messaging apps, and phone calls.
5.  Tenants may travel to view properties that do not match their budget
    or requirements.
6.  Listings can be outdated, misleading, or fraudulent.
7.  It can be difficult to confirm who is responsible for a property.

### Landlord problems

1.  Landlords may have limited reach beyond their personal networks.
2.  They may depend on brokers to find tenants.
3.  They repeatedly answer basic questions about rent, location,
    amenities, and availability.
4.  They need an easy way to publish photos and videos.
5.  They need to update availability and listing information.
6.  They need visibility into listing performance and tenant enquiries.

### Proposed value

Zuula should make local rental discovery more transparent and efficient.
Tenants should be able to narrow the search to the area they want,
inspect a listing before travelling, and contact the landlord directly.
Landlords should be able to advertise and manage their properties
without requiring a broker.

Do not change the product into a broker directory or make broker
involvement a required step.

------------------------------------------------------------------------

## 3. Product identity

### Name

**Zuula Home Uganda**

This is the selected project name.

### Tagline

**Find Your Next Home Directly.**

### Positioning

A location-first rental marketplace that helps people discover homes
across Uganda and connect directly with the landlords responsible for
those properties.

### Target roles

-   **Tenant:** Searches for rental properties.
-   **Landlord:** Lists and manages rental properties.
-   **Administrator:** Manages users, verification, listings, reports,
    and platform operations.

### Property categories proposed

-   Single rooms
-   Self-contained rooms
-   Bedsitters / studio units
-   Apartments
-   Houses
-   Hostels / student accommodation
-   Commercial rental spaces

------------------------------------------------------------------------

## 4. Uganda localization requirements

Localization is a core product requirement.

### Currency

Use Ugandan shillings (UGX) throughout the product.

Examples:

-   `UGX 250,000 / month`
-   `UGX 450,000 / month`
-   `UGX 1,200,000 / month`

Do not use USD or `$` in normal product screens. Store currency
explicitly in the data model even if UGX is the only currency at launch.

### Example locations

Districts, cities, and towns:

-   Kampala
-   Wakiso
-   Mukono
-   Jinja
-   Mbarara
-   Gulu
-   Mbale
-   Masaka

Neighbourhoods and areas:

-   Kira
-   Najjera
-   Kyaliwajjala
-   Ntinda
-   Bukoto
-   Kololo
-   Nansana
-   Kyengera
-   Bweyogerere
-   Kasangati

These are examples, not a complete official location dataset. A reliable
Ugandan location hierarchy and data source still need to be selected.

### Phone numbers

Use Uganda's `+256` country code in examples and phone fields,
e.g. `+256 7XX XXX XXX`. Validate and normalize numbers in code.

### Maps

Maps must show Uganda, initially with useful coverage around Kampala and
Wakiso. Never use US maps or American rental examples in the product UI.

### Property imagery

Use realistic Ugandan housing examples: urban apartments, rental units,
multi-unit blocks, residential compounds, standalone homes, student
accommodation, and commercial premises. Avoid using North American
suburban homes as the default imagery.

------------------------------------------------------------------------

## 5. Design direction

The founder selected an **Uber-inspired theme**.

Use Uber's design philosophy---minimalism, clear hierarchy, strong
typography, simple navigation, purposeful interactions---without copying
its proprietary UI. Combine this with Airbnb-style property presentation
and Google Material 3 usability principles.

### Desired qualities

-   Premium, modern, minimal, professional, trustworthy
-   Strong typography and clear information hierarchy
-   Black/white foundation and restrained accent colour
-   Large property imagery
-   Clean functional cards
-   Consistent spacing
-   Simple icons
-   Clear calls to action
-   Subtle transitions and feedback
-   Accessible touch targets

### Avoid

-   Heavy gradients
-   Glassmorphism
-   Neon colours
-   Cartoon-like illustrations
-   Excessive shadows
-   Cluttered layouts
-   Decorative elements that do not improve usability

### Working colour palette

  Role         Colour              Hex
  ------------ ------------------- -----------
  Primary      Black               `#000000`
  Background   White               `#FFFFFF`
  Accent       Professional blue   `#1565C0`
  Success      Green               `#00A86B`
  Warning      Gold                `#FFC107`
  Error        Red                 `#D32F2F`

This is the current working palette, not a final audited design system.
Refine it in Stitch and implement it centrally in the Vue design system.

### Design system

Create reusable tokens and components for:

-   Colours, typography, spacing, radii, elevation
-   Buttons and text fields
-   Search bars and filter chips
-   Property cards and video cards
-   Navigation bars
-   Landlord/verification badges
-   Dialogs and bottom sheets
-   Loading, empty, and error states

An 8-point spacing system and 16--20 px card radii were proposed as
starting points.

------------------------------------------------------------------------

## 6. User journeys

### Tenant journey

1.  Open the app and complete onboarding or sign in.
2.  Search for a preferred Ugandan location.
3.  Browse properties in that location.
4.  Apply rent, property type, room, and amenity filters.
5.  Open a property detail page.
6.  Inspect photos, videos, location, rent, amenities, and landlord
    details.
7.  Save or share the property.
8.  Call, WhatsApp, or message the landlord.
9.  Arrange a viewing directly.
10. Report the listing if it appears suspicious or inaccurate.

### Landlord journey

1.  Register as a landlord.
2.  Verify phone number.
3.  Complete profile.
4.  Submit verification information if required.
5.  Create a property listing.
6.  Enter details, rent, location, and amenities.
7.  Upload photos and optional short video tours.
8.  Preview the listing.
9.  Publish or submit for review.
10. Receive tenant enquiries.
11. Update details and availability.
12. Mark a property occupied/unavailable when appropriate.
13. Review listing performance.

### Administrator journey

1.  Securely sign in.
2.  Review platform activity.
3.  Manage users.
4.  Review landlord verification.
5.  Moderate property listings.
6.  Investigate reports and suspected fraud.
7.  Apply proportionate enforcement.
8.  Monitor growth and business metrics.
9.  Manage settings and announcements.
10. Review audit history.

------------------------------------------------------------------------

## 7. Feature specification

### 7.1 Authentication and onboarding

Previously specified screens:

-   Splash
-   Three onboarding screens
-   Welcome
-   Login
-   Registration
-   OTP/phone verification
-   Forgot password
-   Password reset

Onboarding content:

1.  **Discover Homes Near You** --- Browse rental properties across
    Uganda directly from landlords.
2.  **Explore Before You Visit** --- View photographs and short property
    video tours before deciding to visit.
3.  **Connect Directly** --- Call or message landlords without paying
    broker fees.

Welcome screen actions:

-   Find a Home
-   List My Property

Registration fields proposed:

-   Full name
-   Phone number
-   Email (optional in the original design brief)
-   Password
-   Confirm password
-   Role: Tenant or Landlord

The authentication provider, OTP provider, password policy, and recovery
implementation are not yet finalized.

### 7.2 Tenant home

Proposed elements:

-   Greeting
-   Profile avatar
-   Notifications
-   Prominent search field
-   Property categories
-   Featured properties
-   Recently added properties
-   Recommended properties
-   Nearby rentals

Suggested bottom navigation:

1.  Home
2.  Search
3.  Discover
4.  Saved
5.  Profile

Review navigation for overlap between Search and Discover.

### 7.3 Search and filters

Search by region, district, town, neighbourhood, or relevant keyword.

Proposed filters:

-   Minimum/maximum rent
-   Property type
-   Bedrooms
-   Bathrooms
-   Parking
-   Water
-   Electricity
-   Security
-   Other amenities
-   Availability

Sort options:

-   Newest
-   Lowest price
-   Highest price
-   Nearby

Support list/map switching where map search is available. Filtering and
pagination should be performed efficiently by the backend, not by
downloading the entire property database to the phone.

### 7.4 Map search

Requirements:

-   Uganda map, initially focused on Kampala/Wakiso
-   Property markers based on actual coordinates
-   Pan and zoom
-   Search within visible map bounds
-   Current-location control with permission
-   Bottom-sheet property preview
-   Open property details from preview

Store latitude/longitude as well as human-readable location fields.
Google Maps was proposed, but provider, pricing, coverage, and licensing
must be evaluated before commitment. Consider PostGIS for backend
geospatial queries.

### 7.5 Property details

Display:

-   Photo gallery
-   Video tour preview
-   Property title
-   Monthly rent in UGX
-   Location
-   Property type
-   Bedrooms and bathrooms
-   Description
-   Amenities
-   Availability
-   Landlord profile
-   Verification state
-   Call, WhatsApp, and possibly message actions
-   Save
-   Share
-   Report listing

Example mock listing:

**2 Bedroom Apartment**\
Kira, Wakiso\
**UGX 450,000 / month**

Possible amenities: water, electricity, security, parking, internet,
garden, fence, generator. Only display amenities declared for that
property.

### 7.6 Landlord profile and trust

Potential fields shown publicly:

-   Profile image
-   Display name
-   Phone verification state
-   Landlord verification state
-   General location
-   Active listing count
-   Rating/reviews if a properly governed review system is implemented

Do not label a landlord verified merely because they uploaded a profile
image. Define what each badge actually means and base it on a real
verification process.

### 7.7 Property photos and video tours

The founder considered a TikTok-style video experience. The
recommendation was to avoid building a full social network at launch.

**Initial proposed media limits:**

-   Up to 20 photos per property
-   Up to 5 video tours per property
-   Maximum 60 seconds per video

These are proposed limits and should be validated against cost, upload
performance, and user behaviour.

Video examples:

-   Full property walkthrough
-   Living room
-   Bedrooms
-   Kitchen
-   Bathroom
-   Compound/exterior

The tenant design prompt included Like, Comment, Save, Share, Call
Landlord, and View Property. Prioritize reliable playback, property
context, saving/sharing, and landlord contact. Likes and comments can be
deferred because they introduce moderation and engineering complexity.

A later vertical discovery feed may show property videos, but each video
must belong to a listing and link back to the full property details. It
is a property-discovery tool, not a creator social network.

Media engineering considerations:

-   Image resizing/compression
-   Video size and duration limits
-   Server-side validation
-   Video transcoding
-   Thumbnail generation
-   CDN delivery
-   Upload progress, retry, and cancellation
-   Storage quotas and retention
-   Media moderation

Store media files in object storage, not as large binary blobs in
PostgreSQL. Store media metadata and object references in the database.

### 7.8 Saved properties

Tenants can save/remove listings, browse saved properties, and open or
share them. Prevent duplicate saves by the same tenant for the same
property.

### 7.9 Notifications

Potential events:

-   New listing in preferred area
-   Landlord replied
-   Saved property's rent changed
-   Saved property's availability changed
-   New video tour
-   Viewing reminder
-   Account or verification update

Keep notifications relevant and configurable.

### 7.10 Landlord dashboard

Proposed KPI cards:

-   Active Listings
-   Total Views
-   Tenant Calls
-   Saved Properties
-   Video Views

Quick actions:

-   Add Property
-   Manage Listings
-   View Analytics

Recent activity examples:

-   Tenant viewed a property
-   Property received saves
-   New enquiry received

All production metrics must be calculated from real backend events, not
hardcoded demo numbers.

### 7.11 Add-property wizard

A five-step workflow was specified.

**Step 1 --- Property Details** - Title - Property type - Monthly rent -
Bedrooms - Bathrooms - Description

**Step 2 --- Location** - Region - District - Area - Village/zone if
useful - Map location - Latitude/longitude - Use Current Location action
where appropriate

**Step 3 --- Amenities** - Water - Electricity - Security guard -
Parking - Internet - Garden - Fence - Backup generator

**Step 4 --- Media** - Upload photos - Upload video tours - Preview,
reorder, and remove media - Show progress - Enforce count, size, format,
and duration limits

**Step 5 --- Preview and Publish** - Show the listing as tenants will
see it - Save Draft - Publish Property

Publishing may require moderation, depending on the final anti-fraud
policy.

### 7.12 My Listings

Proposed statuses:

-   Draft
-   Pending Review
-   Active
-   Rejected
-   Paused
-   Occupied
-   Suspended

Actions:

-   View
-   Edit
-   Update media
-   Pause/resume
-   Mark occupied
-   Delete/archive according to policy
-   View analytics

Use explicit state transitions and backend permission checks.

### 7.13 Analytics

Potential metrics:

-   Property views
-   Unique viewers, if privacy-compliant
-   Call actions
-   WhatsApp clicks
-   Saves
-   Shares
-   Video views
-   Enquiries

A tap on a call button is a call action, not proof that a call was
completed. Label metrics accurately.

### 7.14 Verification

Previously proposed checks:

-   Phone verification
-   Profile photo
-   National ID submission
-   Potential proof of ownership or authority to advertise

Define exactly what each verification level means. Identity documents
need strict access controls, secure storage, retention rules, and audit
logs. Never expose these documents to tenants or ordinary users.

### 7.15 Messaging

In-app chat was proposed with:

-   Conversation list
-   Message history
-   Property reference
-   Text messages
-   Timestamps
-   Read state
-   Report/block controls
-   Push notifications

For the MVP, direct phone and WhatsApp contact may be sufficient. Add
chat when the platform can support reliable delivery, moderation, abuse
reporting, and privacy.

### 7.16 Viewing appointments

Future workflow:

1.  Tenant requests a date/time.
2.  Landlord accepts, rejects, or proposes another time.
3.  Both parties receive confirmation.
4.  Appointment can be rescheduled or cancelled.

Not confirmed as an MVP requirement.

### 7.17 Monetization and payments

Ideas discussed:

-   Free landlord tier
-   Paid subscriptions
-   Featured listings
-   Premium visibility
-   Higher listing limits
-   Advanced analytics

MTN Mobile Money and Airtel Money were proposed as possible
integrations. No provider, price, subscription model, or payment flow
has been finalized.

Do not undermine the direct-contact promise by introducing tenant
charges that function like broker access fees without a clear reason.

### 7.18 Reviews and ratings

Reviews were included in an early technical outline, but need safeguards
against fake reviews, retaliation, and manipulation. Consider verified
interaction eligibility, reporting, moderation, and published review
rules. Reviews may be deferred.

### 7.19 Reports and safety

Report categories:

-   Fake listing
-   Incorrect information
-   Property unavailable
-   Suspected fraud
-   Spam
-   Misleading images/video
-   Harassment

Reports should create an auditable moderation case with status,
evidence, reviewer, and action history.

------------------------------------------------------------------------

## 8. Admin dashboard

The admin interface was envisioned as a separate desktop web dashboard.

### Design references

-   Uber operations tools
-   Airbnb administration
-   Stripe dashboard
-   Modern SaaS dashboards

### Sidebar

-   Dashboard
-   Users
-   Tenants
-   Landlords
-   Properties
-   Verification
-   Reports
-   Analytics
-   Payments
-   Settings

Include collapsible navigation, active state, header search,
notifications, and admin profile/role.

### Admin screens

1.  **Dashboard:** total users, tenants, landlords, active properties,
    pending approvals, revenue; user/property/revenue growth; activity
    feed.
2.  **User management:** all users, tenants, landlords; profile, name,
    phone, role, location, status, join date, actions.
3.  **Landlord management:** profile, phone, location, verification,
    listing count, account state.
4.  **Property moderation:** image, title, location, price, landlord,
    status; approve, reject, request changes, suspend.
5.  **Verification centre:** review submissions; approve, reject,
    request more information.
6.  **Reports/fraud:** report ID, reporter, related user/property,
    reason, evidence, date, status, assigned reviewer, resolution.
7.  **Analytics:** searches, property views, video views, call/WhatsApp
    actions, saves, shares, popular areas, property types, listed rents.
8.  **Payments/revenue:** subscriptions, featured listings, premium
    landlords, transactions and payment state, if monetization is
    implemented.
9.  **Notifications:** announcements, system alerts, verification
    reminders, targeted messages.
10. **Settings:** general configuration, permissions, security,
    notifications, payments, API configuration, moderation, audit logs.

Do not expose secrets, credentials, or private documents in the admin
UI. Use role permissions and audit logging.

------------------------------------------------------------------------

## 9. Technology direction

### Current implementation direction

-   Frontend: Vue 3 with TypeScript single-file components
-   Build tool: Vite
-   UI approach: Vue Composition API and responsive CSS
-   Map preview: Leaflet with OpenStreetMap tiles
-   Current data: typed local sample data and browser local storage for
    demo-only saves and drafts
-   Target: responsive web application

The Vue implementation replaces the earlier Flutter direction for this
phase. Native mobile apps may be reconsidered after validating the web
MVP and marketplace workflows.

### Previous direction (superseded for this phase)

-   Mobile framework: **Flutter**
-   Language: Dart
-   UI design: Google Stitch
-   AI-assisted implementation: Google Antigravity
-   Cursor may also be used as an additional coding environment
-   Target: Android and iOS

The founder considered React Native but decided to focus on Flutter.

A Mac is not required for all Flutter development. However,
Apple-platform build, signing, and publishing workflows have macOS/Xcode
requirements. Plan access to a Mac or suitable macOS build
infrastructure for iOS release work.

### Proposed Flutter packages and architecture

  -----------------------------------------------------------------------
  Concern                             Proposal
  ----------------------------------- -----------------------------------
  State management                    Riverpod

  Navigation                          GoRouter

  HTTP                                Dio

  UI                                  Flutter + Material 3

  Local preferences                   Shared Preferences or suitable
                                      secure/local storage

  Maps                                Google Maps SDK or evaluated
                                      alternative

  Push                                Firebase Cloud Messaging
  -----------------------------------------------------------------------

Select compatible, maintained versions when development begins.

### Backend --- not finalized

Two backend options were discussed:

-   FastAPI
-   NestJS

PostgreSQL was proposed as the relational database.

The next assistant must compare options based on team skills,
maintainability, authentication, media workflows, geospatial search,
background jobs, deployment costs, monitoring, and long-term support. Do
not silently assume the choice is final.

### Database

PostgreSQL is the proposed database. Evaluate PostGIS for geospatial
queries.

### Media storage

Cloudinary and AWS S3 were considered. No provider has been selected.
Compare upload support, image transformation, video transcoding, CDN
delivery, regional performance, pricing, and operational complexity.

### Authentication

JWT authentication was proposed. Firebase Authentication was also
mentioned as an option, but no final choice was made. Avoid combining
competing auth systems without a clear architectural reason.

Production authentication should include secure password hashing if
passwords are managed by the app, phone verification, token expiry,
refresh/revocation strategy, secure device storage, role authorization,
rate limiting, and recovery.

### Notifications

Firebase Cloud Messaging was proposed. The backend should control
notification eligibility and event generation.

### Payments

MTN Mobile Money and Airtel Money are possible future integrations. No
payment provider or payment workflow is confirmed.

------------------------------------------------------------------------

## 10. Initial data model proposal

This is a starting point, not a final production schema.

### Users

Possible fields:

-   `id`
-   `full_name`
-   `phone_number`
-   `email`
-   `password_hash` or external auth identifier
-   `role`
-   `profile_image_url`
-   `account_status`
-   `phone_verified_at`
-   `created_at`
-   `updated_at`

Never store plaintext passwords.

### Locations

Prefer normalized location entities instead of repeating arbitrary
location strings:

-   Regions
-   Districts
-   Cities/towns
-   Areas/neighbourhoods
-   Villages/zones, if needed

Properties reference location records and may store coordinates.

### Properties

Possible fields:

-   `id`
-   `landlord_id`
-   `title`
-   `description`
-   `property_type`
-   `monthly_rent`
-   `currency`
-   location references
-   `address_description`
-   `latitude`
-   `longitude`
-   `bedrooms`
-   `bathrooms`
-   `availability_status`
-   `moderation_status`
-   `published_at`
-   `created_at`
-   `updated_at`

Use an appropriate decimal/numeric representation for money, not
floating-point arithmetic.

### Property media

-   `id`
-   `property_id`
-   `media_type`
-   `media_url` or storage key
-   `thumbnail_url`
-   `sort_order`
-   `duration_seconds`
-   `file_size_bytes`
-   `processing_status`
-   `created_at`

### Amenities

Use `amenities` and `property_amenities` many-to-many entities.

### Favorites

-   `id`
-   `tenant_id`
-   `property_id`
-   `created_at`

Add uniqueness on tenant/property.

### Messaging

-   `conversations`
-   `messages`

A conversation should reference the tenant, landlord, and optionally a
property. Messages should include sender, type/body, timestamp, and read
state.

### Notifications

-   `id`
-   `user_id`
-   `type`
-   `title`
-   `body`
-   `payload`
-   `read_at`
-   `created_at`

### Verification

-   `id`
-   `landlord_id`
-   `document_type`
-   `secure_document_reference`
-   `status`
-   `reviewer_id`
-   `review_notes`
-   `submitted_at`
-   `reviewed_at`

### Reports

-   `id`
-   `reporter_id`
-   `reported_user_id`, if applicable
-   `property_id`, if applicable
-   `reason`
-   `description`
-   `evidence_reference`
-   `status`
-   `assigned_admin_id`
-   `created_at`
-   `resolved_at`

### Additional entities to evaluate

-   Property status history
-   Verification audit history
-   Admin audit logs
-   Viewing appointments
-   Search preferences
-   Notification preferences
-   Media processing jobs
-   Subscription plans
-   Subscription records
-   Payment transactions
-   Property view events
-   Contact action events
-   Video view events
-   Moderation actions
-   Device/push tokens

Only add entities needed for the agreed release scope.

------------------------------------------------------------------------

## 11. API modules proposed

These are conceptual modules, not a finalized API contract.

### Authentication

-   Register
-   Login
-   Verify OTP/phone
-   Refresh session
-   Logout
-   Password recovery

### Users

-   Get current profile
-   Update profile
-   View public landlord profile
-   Update notification preferences

### Properties

-   Search/list
-   Get details
-   Create
-   Update
-   Change availability
-   Pause/resume
-   Submit for review
-   Delete/archive according to policy

### Search/maps

-   Search by location and filters
-   Search by map bounds
-   Nearby listings
-   Location suggestions

### Media

-   Request upload authorization
-   Upload media
-   Complete upload
-   Get media metadata
-   Delete/replace media

### Favorites

-   Add
-   Remove
-   List saved properties

### Messaging/contact

-   Record contact action
-   Create conversation
-   List conversations
-   Send message
-   Retrieve history

### Notifications

-   List
-   Mark read
-   Update push token

### Landlord analytics

-   Listing performance
-   Date-filtered metrics

### Admin

-   User management
-   Verification review
-   Property moderation
-   Reports/investigations
-   Analytics
-   Audit logs

Before implementation, define request/response schemas, pagination,
sorting, validation, error format, authorization, and API versioning.

------------------------------------------------------------------------

## 12. Performance and reliability

The app must work well for Ugandan users who may have mid-range Android
devices, limited storage, and inconsistent or expensive mobile data.

Prioritize:

-   Fast startup
-   Efficient memory use
-   Smooth scrolling
-   Paginated search
-   Lazy loading
-   Image thumbnails and compression
-   Appropriate image resolutions
-   Video size/duration limits
-   Retryable uploads
-   Cached images
-   Clear loading/error states
-   Network timeouts
-   Request cancellation
-   Backend query optimization

Do not autoplay large videos everywhere. Consider data-saving defaults
and user-controlled playback.

### Offline-friendly behaviour

Live search and messaging require internet, but the app can:

-   Cache recently viewed listing details
-   Cache saved listing metadata
-   Preserve unfinished property drafts locally
-   Retry/resume uploads where feasible
-   Indicate when cached data may be stale

Never present stale availability as confirmed current availability.

------------------------------------------------------------------------

## 13. Security, privacy, and trust

Requirements:

1.  Enforce authorization on the backend.
2.  Validate input server-side.
3.  Hash passwords securely if managed by the platform.
4.  Protect access and refresh tokens.
5.  Rate-limit authentication, OTP, search abuse, and uploads.
6.  Validate media type, size, and content.
7.  Keep identity documents in protected storage.
8.  Use signed, time-limited access for private files where appropriate.
9.  Maintain admin audit logs.
10. Restrict admin permissions by role.
11. Provide account/data deletion processes consistent with applicable
    law.
12. Publish privacy policy and terms.
13. Provide report mechanisms for suspicious listings/users.
14. Never expose private verification documents to tenants.
15. Use HTTPS in production.
16. Keep secrets out of source control and mobile bundles.

Review Uganda's applicable data protection and privacy requirements
before launch. Build privacy controls into the architecture from the
beginning.

------------------------------------------------------------------------

## 14. Stitch design workflow and prompts

The founder chose Google Stitch to generate the UI. The original plan
paired it with Flutter; the current implementation uses Vue 3 and
TypeScript instead.

The prompts were deliberately separated into modules.

### Prompt 1 --- Design System

Establish:

-   Brand identity
-   Colour palette
-   Typography
-   Spacing
-   Buttons/cards/components
-   Uber-inspired design direction
-   Uganda-specific localization

### Prompt 2 --- Authentication

Screens:

-   Splash
-   Onboarding
-   Welcome
-   Login
-   Register
-   OTP verification
-   Forgot password

### Prompt 3 --- Tenant Module

Screens:

-   Home
-   Search
-   Filters
-   Map
-   Property details
-   Property video tours
-   Saved properties
-   Notifications
-   Tenant profile

### Prompt 4 --- Landlord Module

Screens:

-   Dashboard
-   Add-property wizard
-   My listings
-   Listing management
-   Analytics
-   Messages
-   Verification
-   Landlord profile
-   Subscription placeholder

### Prompt 5 --- Admin Dashboard

Desktop web screens:

-   Dashboard
-   User management
-   Landlord management
-   Property moderation
-   Verification
-   Reports/fraud
-   Analytics
-   Payments/revenue
-   Notifications
-   Settings

### Stitch rules

-   Generate one module at a time.
-   Reuse the same design system.
-   Use UGX.
-   Use Ugandan phone numbers.
-   Use Ugandan locations.
-   Use maps centred on Uganda.
-   Use realistic Ugandan property imagery.
-   Preserve the Uber-inspired minimalist style.
-   Keep property discovery central.
-   Design relevant loading, empty, error, and interaction states.
-   Review and refine screens before implementation.

------------------------------------------------------------------------

## 15. Antigravity implementation workflow

This section records the former Flutter workflow. It is historical; use
the current Vue and TypeScript repository for implementation.

Expected workflow:

1.  Finalize Stitch design system.
2.  Finalize authentication.
3.  Finalize tenant screens.
4.  Finalize landlord screens.
5.  Decide whether admin is a separate web application.
6.  Connect/export Stitch designs using the supported integration
    available at that time.
7.  Create and configure the Vue 3 + TypeScript project.
8.  Establish architecture and conventions.
9.  Implement design system.
10. Build one feature at a time.
11. Test each feature.
12. Integrate backend incrementally.
13. Add media, maps, notifications, and advanced services.
14. Verify responsive behaviour in current browsers and devices.
15. Prepare release builds.

A Stitch--Antigravity MCP integration was discussed. Verify current
official documentation for exact setup, permissions, API-key
requirements, and supported design-to-code behaviour. A design
connection does not automatically produce production-ready application
code.

### AI coding-agent rules

-   Inspect the repository before changing it.
-   Present a plan before major architectural changes.
-   Preserve approved Stitch designs.
-   Work feature-by-feature.
-   Use reusable widgets.
-   Centralize theme and tokens.
-   Avoid hardcoded repeated styling.
-   Separate presentation, business logic, and data access.
-   Use typed models and validated API responses.
-   Add tests for important logic.
-   Avoid fake production data.
-   Do not claim integrations work until tested.
-   Document assumptions and decisions.
-   Avoid unrelated rewrites.
-   Keep the app runnable after meaningful changes.

------------------------------------------------------------------------

## 16. Current Vue project structure

Current implementation structure:

``` text
zuula-home-uganda/
├── src/
│   ├── App.vue
│   ├── data.ts
│   ├── main.ts
│   ├── style.css
│   └── types.ts
├── index.html
├── package.json
├── tsconfig.json
└── README.md
```

Grow the structure around implemented features. Do not create empty
folders without a concrete need. The admin dashboard may be a separate
web project with its own deployment pipeline.

------------------------------------------------------------------------

## 17. Recommended development phases

### Phase 0 --- Product and technical decisions

-   Confirm MVP scope.
-   Confirm tenant/landlord journeys.
-   Choose backend framework.
-   Choose authentication approach.
-   Choose media storage and processing.
-   Choose map provider.
-   Define Uganda location source/hierarchy.
-   Define verification and moderation policies.
-   Decide hosting and deployment.
-   Review privacy and terms requirements.
-   Approve schema and API contract.

**Deliverables:** Product requirements, architecture decision record,
initial schema, API specification, release scope.

### Phase 1 --- Design and web app foundation

-   Finalize Stitch design system.
-   Create the Vue 3 + TypeScript web application.
-   Configure browser targets and responsive layout.
-   Set up theme/components.
-   Configure navigation and state management.
-   Configure linting/formatting.
-   Set up Git and repeatable builds.
-   Add initial tests.

**Deliverable:** Runnable responsive Vue shell using the approved design
system.

### Phase 2 --- Authentication and profiles

-   Registration/login
-   Phone verification
-   Password recovery
-   Session management
-   Role-aware navigation
-   Tenant and landlord profiles

**Deliverable:** Secure role-aware user access.

### Phase 3 --- Core marketplace

-   Location hierarchy
-   Create/edit property
-   Publish listing
-   Listing status
-   Property details
-   Photos
-   Search/filters
-   Pagination
-   Saved properties

**Deliverable:** Landlords publish listings; tenants discover and save
them.

### Phase 4 --- Maps

-   Uganda map integration
-   Coordinates
-   Markers
-   Map search
-   Location filters
-   Current location

**Deliverable:** Location-based property discovery.

### Phase 5 --- Contact and media

-   Call landlord
-   WhatsApp contact
-   Contact-action tracking
-   Video uploads/playback
-   Thumbnail generation
-   Media validation
-   Share listing

**Deliverable:** Tenants evaluate listings and contact landlords.

### Phase 6 --- Trust and administration

-   Landlord verification
-   Listing moderation
-   User management
-   Reports
-   Fraud investigation
-   Admin audit logs

**Deliverable:** Operational trust and safety controls.

### Phase 7 --- Advanced features

-   Push notifications
-   In-app messaging
-   Viewing appointments
-   Reviews, if approved
-   Video discovery feed
-   Advanced analytics

### Phase 8 --- Monetization

-   Subscriptions
-   Featured listings
-   Mobile Money
-   Payment reconciliation
-   Receipts
-   Revenue reporting

### Phase 9 --- QA and launch

-   Functional and integration tests
-   Security review
-   Performance tests
-   Low-end Android testing
-   Poor-network testing
-   Privacy review
-   Store assets
-   Google Play release
-   iOS signing/release
-   Monitoring and support process

------------------------------------------------------------------------

## 18. Recommended MVP scope

Do not attempt to build every proposed feature before launch.

The first release should prove the central value: tenants can find
genuine rental properties in their preferred Ugandan areas and contact
the responsible landlord directly.

### Tenant MVP

-   Register/login
-   Search by location
-   Filter by rent and property type
-   Browse listings
-   View property details
-   View photos
-   Save properties
-   Call landlord
-   WhatsApp landlord
-   Report listing

### Landlord MVP

-   Register/login
-   Basic phone verification
-   Create/edit listing
-   Add Ugandan location
-   Set rent in UGX
-   Upload photos
-   Publish/manage listing
-   Mark occupied/unavailable

### Admin MVP

-   Secure admin login
-   Review listings
-   Manage users
-   Review reports
-   Basic landlord verification
-   Suspend/reinstate accounts
-   Basic platform statistics

### Infrastructure MVP

-   Backend API
-   PostgreSQL
-   Media storage
-   Authentication
-   Backups
-   Logging
-   Basic monitoring
-   Secure deployment

### Defer until after MVP validation

-   Full social-style video interactions
-   Comments on every video
-   Complex recommendation algorithms
-   Full in-app chat if direct contact is sufficient
-   Viewing appointment calendar
-   Reviews/ratings
-   Mobile Money subscriptions
-   Advanced analytics

The founder can change this scope, but changes should be explicit and
documented.

------------------------------------------------------------------------

## 19. Business model options to validate

No monetization model has been finalized.

Options to test:

1.  Free basic listings to attract landlords and build inventory.
2.  Featured listings for a defined promotional period.
3.  Landlord subscriptions with higher listing limits or management
    features.
4.  Premium analytics for professional landlords.
5.  Future property-management services.

First establish marketplace liquidity: enough genuine listings in useful
areas and enough tenant demand. Do not assume landlords will pay before
testing willingness to pay.

------------------------------------------------------------------------

## 20. Risks and mitigations

### Fake or misleading listings

Mitigate with phone verification, landlord checks, moderation,
reporting, availability updates, and listing reconfirmation.

### Insufficient listing supply

Start in selected launch areas, recruit landlords before public launch,
simplify listing creation, and measure active listings by area.

### Poor listing quality

Use a guided wizard, required fields, photo guidance, location picker,
preview, and completeness indicators.

### Media costs

Restrict length/size, transcode, generate thumbnails, use a CDN, avoid
unnecessary autoplay, and monitor cost per listing and video view.

### Identity-document exposure

Use private storage, least-privilege access, encryption, signed access,
audit logs, and retention policy.

### Fraud and abuse

Provide safety guidance, report/block tools, moderation workflows,
transparent verification labels, and evidence history.

### Overbuilding

Do not attempt to reproduce TikTok, Airbnb, a payments platform, and a
full property-management suite in the first release. Keep the MVP
focused on discovery, trustworthy listings, and direct contact.

------------------------------------------------------------------------

## 21. Success metrics

### Supply

-   Active landlords
-   Active listings
-   New listings per week
-   Listings by area
-   Listing completeness
-   Recently reconfirmed listings

### Demand

-   Registered tenants
-   Monthly active tenants
-   Searches per user
-   Search-to-property-view rate
-   Saved listings
-   Repeat usage

### Connection

-   Call actions
-   WhatsApp actions
-   In-app enquiries
-   Viewing requests if supported
-   Contact actions per listing
-   Tenant-reported successful contacts, if collected responsibly

### Trust

-   Verified landlord percentage
-   Report rate
-   Confirmed fake listing rate
-   Moderation response time
-   Availability accuracy
-   Complaint rate

### Technical

-   Startup time
-   Search response time
-   Crash-free sessions
-   Upload success rate
-   Video playback failures
-   Media delivery cost
-   Infrastructure cost per active user

The most important early measure is whether a tenant can find a
suitable, genuinely available property in the desired area and reach the
landlord.

------------------------------------------------------------------------

## 22. Confirmed direction vs. unresolved decisions

The next AI assistant must preserve this distinction.

### Established in the discussions

  -----------------------------------------------------------------------
  Topic                               Current direction
  ----------------------------------- -----------------------------------
  Product name                        Zuula Home Uganda

  Tagline                             Find Your Next Home Directly.

  Core problem                        Difficulty finding local rentals
                                      and dependence on costly
                                      intermediaries

  Core solution                       Direct tenant-to-landlord rental
                                      marketplace

  Country                             Uganda

  Currency                            UGX

  Localization                        Ugandan locations, phone numbers,
                                      maps, and property imagery

  Frontend (current phase)            Vue 3 + TypeScript + Vite,
                                      responsive web application

  Design tool                         Google Stitch

  AI implementation tool              Google Antigravity

  Visual direction                    Uber-inspired minimal design

  Design references                   Uber, Airbnb, Booking.com, Material
                                      3

  Video direction                     Property-based tours, not a full
                                      social network at launch

  Proposed media limits               20 photos, 5 videos, up to 60
                                      seconds each

  Roles                               Tenant, Landlord, Admin

  Admin UI                            Desktop web dashboard direction
  -----------------------------------------------------------------------

### Still unresolved

  Topic              Decision needed
  ------------------ --------------------------------------------------
  Backend            FastAPI vs NestJS or another justified choice
  Database hosting   PostgreSQL proposed; provider/configuration open
  Geospatial         Evaluate PostGIS
  Authentication     Custom backend auth vs Firebase Auth/other
  OTP provider       Choose provider suitable for Uganda
  Media              Cloudinary vs S3-compatible storage/other
  Video processing   Transcoding and delivery architecture
  Maps               Google Maps vs alternatives
  Location dataset   Reliable Ugandan hierarchy/source
  Admin frontend     Web technology and deployment
  Chat               MVP or later
  Appointments       MVP or later
  Likes/comments     Necessary at launch or deferred
  Reviews            Whether/when to add
  Monetization       Free, featured listings, subscriptions, or mix
  Mobile Money       Provider and payment flow
  Verification       Exact checks, privacy, and badge meaning
  Launch geography   Initial districts/areas
  Moderation         Pre-publication vs risk-based/post-publication
  Media limits       Validate against cost and user needs

Do not present unresolved decisions as founder-approved choices.

------------------------------------------------------------------------

## 23. Instructions to the next AI assistant

You are taking over product and technical planning for **Zuula Home
Uganda**. Treat this report as the current handover document.

Act as a senior product strategist, Vue architect, backend engineer,
and UX reviewer.

### Responsibilities

-   Preserve the product's core purpose.
-   Help the founder make explicit technical decisions.
-   Keep the product localized to Uganda.
-   Protect the direct landlord-to-tenant model.
-   Prioritize a usable MVP.
-   Help translate Stitch designs into maintainable Vue and TypeScript.
-   Review generated code rather than trusting it automatically.
-   Document architectural decisions.
-   Identify security, privacy, performance, and cost risks early.

### Working rules

1.  Do not change the product direction without explaining why and
    obtaining agreement.
2.  Do not invent decisions that have not been made.
3.  Label confirmed requirements, proposals, assumptions, and future
    ideas clearly.
4.  Do not generate the entire application in one uncontrolled step.
5.  Inspect the repository before editing.
6.  Work in small, testable increments.
7.  Preserve approved Stitch designs as closely as practical.
8.  Do not add screens or features without a product reason.
9.  Use UGX and Ugandan examples in UI and test data.
10. Do not use US maps or American rental examples.
11. Never hardcode production credentials or secrets.
12. Do not use fake metrics in production.
13. Explain paid-service trade-offs before recommending a commitment.
14. Maintain a record of technical decisions and unresolved questions.
15. Do not ask the founder to repeat information already in this report.

### Immediate next steps

1.  Summarize the product to confirm understanding.
2.  Review the current Vue repository and the state of Stitch designs.
3.  Confirm the MVP scope.
4.  Compare and recommend backend architecture.
5.  Define the initial data model and API contract.
6.  Define Uganda location and media strategy.
7.  Prepare a phased implementation plan.
8.  Begin implementation only after the key decisions are agreed.

Ask only for genuinely missing information or current project state.

------------------------------------------------------------------------

## 24. Final product vision

A tenant should be able to open Zuula, select an area such as Kira,
Najjera, Ntinda, Mukono, or Jinja, enter a realistic rental budget,
browse genuine properties, inspect photographs and video tours, and
contact the landlord directly.

A landlord should be able to create a professional listing without a
broker, manage availability, and receive enquiries from prospective
tenants.

Zuula should reduce wasted travel, improve transparency, lower reliance
on costly intermediaries, and make rental discovery more efficient
across Uganda.

**Zuula Home Uganda --- Find Your Next Home Directly.**

------------------------------------------------------------------------

*End of handover report.*
