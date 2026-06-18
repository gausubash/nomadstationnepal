# Nomad Station Nepal

Immersive scroll-driven storytelling site for digital nomad tourism in Nepal — with AI workation planning, Stripe booking, and Supabase backend.

**Live:** [nomadstationnepal.com](https://nomadstationnepal.com)

## Features

- **5-chapter scroll story** — Arrival → Work → Weekends → AI Planner → Book (GSAP + Lenis)
- **AI workation planner** — balances weekday work blocks with weekend adventures
- **Stripe checkout** — package booking with add-ons
- **Supabase** — itineraries, bookings, availability
- **Optional 3D hero** — React Three Fiber mountain scene
- **Reduced-motion fallback** — accessible static version

## Quick start

```bash
npm install
cp .env.example .env.local
# Fill in env vars (see below)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local`:

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | e.g. `https://nomadstationnepal.com` |
| `NEXT_PUBLIC_SUPABASE_URL` | For DB | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For DB | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | For API | Server-side writes |
| `OPENAI_API_KEY` | Optional | AI planner (falls back to mock without it) |
| `STRIPE_SECRET_KEY` | For payments | Stripe secret key |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | For payments | Stripe publishable key |
| `STRIPE_WEBHOOK_SECRET` | For payments | Stripe webhook signing secret |

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run the migration in `supabase/migrations/001_initial_schema.sql` via the SQL editor
3. Add env vars to `.env.local` and Vercel

## Stripe setup

1. Create products/prices in Stripe Dashboard (or use dynamic `price_data` — already implemented)
2. Add webhook endpoint: `https://nomadstationnepal.com/api/stripe/webhook`
3. Listen for `checkout.session.completed`
4. Copy webhook signing secret to `STRIPE_WEBHOOK_SECRET`

## Deploy to Vercel

```bash
npx vercel
# or connect GitHub repo gausubash/nomadstationnepal in Vercel dashboard
```

### Custom domain DNS (nomadstationnepal.com)

At your domain registrar, add these records:

| Type | Name | Value |
|---|---|---|
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com` |

Then in Vercel → Project → Settings → Domains:
1. Add `nomadstationnepal.com`
2. Add `www.nomadstationnepal.com` (redirect to apex)

Vercel will provision SSL automatically.

## Project structure

```
src/
├── app/              # Pages & API routes
├── components/
│   ├── story/        # Scroll chapters
│   ├── planner/      # AI trip planner
│   └── booking/      # Checkout form
├── content/site.ts   # Marketing copy & packages
└── lib/              # Supabase, Stripe, AI
```

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint

## License

Private — Nomad Station Nepal
