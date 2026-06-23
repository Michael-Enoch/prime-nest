# PrimeNest Realty Real Estate Demo

Frontend-only Vite + React + TypeScript real estate lead-generation demo for a neutral sample brand, PrimeNest Realty. It presents property listings, buyer guidance, and WhatsApp inspection request flows for Nigerian real estate companies.

The demo is suitable for pitching property developers, property companies, and investment brands in Port Harcourt, Rivers State. It does not impersonate any real company.

## Tech Stack

- Vite 8
- React 18
- TypeScript
- Tailwind CSS 4
- React Router hash routing for static hosting
- Static/local property data
- WhatsApp and mailto enquiry fallbacks

## Install

```bash
npm install
```

Use npm for this project. Do not use pnpm.

## Run Locally

```bash
npm run dev
```

## Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Environment Variables

Copy `.env.example` to `.env` for local overrides.

```bash
VITE_BUSINESS_NAME="PrimeNest Realty"
VITE_BUSINESS_FULL_NAME="PrimeNest Property Group"
VITE_BUSINESS_LOCATION="Port Harcourt, Rivers State, Nigeria"
VITE_BUSINESS_WHATSAPP="2348000000000"
VITE_BUSINESS_EMAIL="sales@primestaterealty.example"
VITE_BUSINESS_INSTAGRAM="primestate_realty"
VITE_BUSINESS_WEBSITE=""
```

Before going live, replace the placeholder WhatsApp number with the real business number in international format, digits only, for example `2348012345678`.

## Business Config

Runtime business values are read in `src/app/config.ts`. Review these before deployment:

- Business name and full name
- Business location
- WhatsApp number
- Email address
- Instagram handle or URL
- Website URL if available
- Property names, prices, locations, categories, images, videos, brochures, documents, and payment plans in `src/app/data/properties.ts`

## Demo Boundaries

This version is intentionally static and frontend-only. It does not include:

- Backend or database
- Supabase
- Admin dashboard
- CRM lead routing
- Property upload/edit system
- Customer login
- Online payment
- Real calendar sync
- Map API keys
- Real booking confirmation
- Email automation with private credentials

Inspection requests are phrased as preferred time requests and are sent to WhatsApp for sales team confirmation.

## Placeholder Content Warning

The current properties, pricing, payment plans, documents, images, videos, brochures, testimonials, and business details are demo placeholders. Do not present them as verified real inventory.

Before production, a real client must supply:

- Real company name and copy
- Real WhatsApp number and email
- Real property images and videos
- Real brochures
- Real property prices
- Real payment plans
- Real locations and landmarks
- Real documentation details
- Final inspection process
- Domain name and deployment settings
- Final CRM/dashboard decision

## Future Backend, CRM, and Dashboard Options

For the current pitch demo, an admin dashboard is not required. Static/local data plus WhatsApp inspection requests are enough to demonstrate the business value.

A dashboard becomes justified when the client needs to frequently manage:

- Property CRUD
- Image/gallery upload
- Video/media upload
- Availability and status
- Inspection enquiry tracking
- Staff or realtor assignment
- Lead notes and lead status
- Featured property management
- Project or campaign pages
- Basic analytics
- Document labels
- Brochure upload/management
- CRM routing

Future integration options include Supabase, Airtable, Google Sheets, EmailJS, a custom backend, HubSpot, Zoho CRM, or an internal sales dashboard.

## Deployment

The app uses hash routing, so routes like `/#/properties`, `/#/property/greenfield-luxury-estate`, and legacy aliases like `/#/shop` work on static hosts without rewrite rules.

Vercel or Netlify settings:

- Build command: `npm run build`
- Output directory: `dist`
- Node: 24 or another modern version supported by Vite 8

## Notes

- `.env` is ignored by git; `.env.example` is safe to commit.
- External links use safe `rel="noopener noreferrer"` where needed.
- WhatsApp messages are URL encoded.
- LocalStorage is parsed defensively.
- `npm audit` should be reviewed before deployment.
- The build may warn that the main chunk is over 500 kB because the project includes a broad UI dependency set. This is a performance optimization target, not a build failure.
