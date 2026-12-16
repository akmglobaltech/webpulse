# WEBPULSE

Website intelligence SaaS platform — **Free + Pro** editions.

## Current foundation

- Next.js App Router + TypeScript
- Responsive WEBPULSE landing page and dashboard shell
- Supabase browser and server clients using cookie-based SSR
- Supabase request proxy for session refresh and claim validation
- ESLint and TypeScript scripts
- Environment template linked to the provisioned Supabase project

## Connected infrastructure

- GitHub: https://github.com/akmglobaltech/webpulse
- Supabase project: `webpulse`
- Project ref: `wnsoyprlawzbtclentwm`
- Project URL: `https://wnsoyprlawzbtclentwm.supabase.co`
- Region: `ap-southeast-1` (Singapore)

The initial database schema is already provisioned in the connected Supabase project. It contains:

- `profiles`
- `websites`
- `scan_reports`
- `scan_results`
- `subscriptions`
- `usage_logs`
- `monitoring`

Row Level Security is enabled on the initial tables. Do not reapply a guessed or duplicate initial migration to the live database.

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Local setup

1. Clone the repository:

   ```bash
   git clone https://github.com/akmglobaltech/webpulse.git
   cd webpulse
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy the environment template:

   ```bash
   cp .env.example .env.local
   ```

4. In Supabase Dashboard → Project Settings → API Keys, copy the project's **publishable** key into `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local`.

   Publishable keys are intended for browser use. Never put a Supabase secret/service-role key in a `NEXT_PUBLIC_` variable or commit privileged credentials to Git.

5. Start the app:

   ```bash
   npm run dev
   ```

6. Open http://localhost:3000.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript validation

## URL scanner security requirements

Before enabling user-submitted URL scans, implement and test:

- HTTP/HTTPS protocol allowlisting.
- DNS resolution checks that reject loopback, private, link-local, multicast, reserved, and cloud metadata IP ranges.
- Revalidation of every redirect target after DNS resolution.
- DNS rebinding and alternate IP-encoding defenses.
- Strict connection/read timeouts and response-size limits.
- Per-account and per-IP rate limits.
- Safe parsing of untrusted HTML and response headers.
- No service-role or secret key exposure in browser bundles.

## Product status

The repository currently contains the application foundation and a basic landing/dashboard shell. Authentication screens, website onboarding, the production URL scanner, scan reports, monitoring scheduler, subscription enforcement, and billing are not implemented yet. No scan scores or sample metrics are fabricated.

Proprietary — all rights reserved.
