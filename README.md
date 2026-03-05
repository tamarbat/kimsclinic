# Kim's Acupuncture Scheduling Site

Production-ready Next.js App Router site for a single-doctor acupuncture clinic with Supabase-backed scheduling and transactional notifications.

## ✅ Prerequisites

- Node.js 20.9+ (Next.js 16 requires this)
- Supabase project (Postgres)
- Twilio account for SMS confirmations
- SendGrid API key for email confirmations (or update `lib/notifications.ts` for another provider)

## 🚀 Local setup

1. Install dependencies.
2. Copy `.env.example` to `.env.local` and fill values.
3. Apply the Supabase schema.
4. Run the dev server.

```bash
npm install
npm run dev
```

## 📦 Environment variables

Set these in `.env.local` (and in Vercel):

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server only)
- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN`
- `TWILIO_FROM_NUMBER`
- `EMAIL_PROVIDER_API_KEY`
- `EMAIL_FROM`
- `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.com`)

## 🗄️ Supabase schema

Use the SQL in `supabase/schema.sql` to create tables, constraints, and RLS policies.

## 🧪 Running locally

```bash
npm run dev
```

## 🚢 Deploying to Vercel

1. Push this repository to GitHub.
2. Import into Vercel and set environment variables.
3. Ensure Supabase is reachable and schema applied.

## 🧠 Notes

- Booking is API-only; client never sees Supabase service role keys.
- Appointment slots are 45 minutes, 9:00am–5:00pm MT (last start at 4:00pm).
- All availability is computed in `America/Denver` time.
