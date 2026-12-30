# Belle Love Starts

A Next.js storefront for Belle Love Starts, with a real backend: Postgres
(via Drizzle ORM), credentials auth (NextAuth.js), a mock checkout, and a
role-gated admin dashboard for products and orders.

## Stack

- **Next.js 16** (App Router), React 19, Tailwind CSS v4
- **Postgres** + **Drizzle ORM** (`src/db/schema.ts`, `src/db/client.ts`)
- **NextAuth.js v5** (credentials provider, JWT sessions) — `src/auth.ts`
- Product catalog is statically generated from `src/lib/generated/products.json`
  for fast browsing/SEO; **auth, checkout and orders are real API routes**
  backed by Postgres (`src/app/api/**`)

> This project previously deployed to GitHub Pages as a static export. Once
> it grew real API routes it needed a server runtime, so it now deploys to
> Vercel instead — see `.github/workflows/deploy-pages.yml.disabled` for the
> retired static workflow.

## Local development

1. Install dependencies: `npm install`
2. Have a local Postgres running and create a database, e.g.:
   ```bash
   createdb belle_love_starts
   ```
3. Copy `.env.example` to `.env.local` and fill in `DATABASE_URL` (and a
   random `AUTH_SECRET` — `openssl rand -base64 32`).
4. Push the schema and seed the catalog:
   ```bash
   npm run db:push
   npm run db:seed
   ```
5. `npm run dev` and open http://localhost:3000

### Creating the first admin user

Sign up normally through `/account` — every new account starts as a
`customer`. To make one an admin, run this once against your database:

```sql
UPDATE users SET role = 'admin' WHERE email = 'you@example.com';
```

Admins can manage products and orders at `/admin`.

## Deploying to Vercel

1. Push this repo to GitHub (already done) and import it in
   [Vercel](https://vercel.com/new).
2. Provision a Postgres database (Vercel Postgres, Neon, Supabase, etc.)
   and copy its connection string.
3. In the Vercel project's **Environment Variables**, set:
   - `DATABASE_URL` — the Postgres connection string
   - `AUTH_SECRET` — a random secret (`openssl rand -base64 32`)
   - `NEXTAUTH_URL` — your deployment URL (optional — `trustHost` is
     enabled, so this mainly matters for email/callback links if added
     later)
4. Deploy. Then, from your own machine (with `DATABASE_URL` pointed at the
   production database), run once:
   ```bash
   npm run db:push
   npm run db:seed
   ```
5. Promote your account to admin with the SQL command above, run against
   the production database.

Payments are mocked for now — checkout creates a real `paid` order record
but doesn't call Koko or Dialog Genie yet.

## Useful scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` / `npm run start` | Production build / server |
| `npm run db:push` | Push the Drizzle schema to `DATABASE_URL` |
| `npm run db:seed` | Seed the product catalog into Postgres |
| `npm run db:studio` | Open Drizzle Studio to browse the database |
| `npm run lint` | Lint the project |
