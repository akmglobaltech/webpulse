# WEBPULSE

Website intelligence SaaS platform — **Free + Pro** editions.

## Current implementation

- Next.js App Router + TypeScript
- Responsive landing page and authenticated workspace dashboard
- Supabase email/password sign-up, sign-in, email confirmation callback, and sign-out
- Cookie-based Supabase SSR clients and request proxy session refresh
- Live authenticated URL scanner connected to Supabase
- Scan reports, check results, website records, and monthly usage quota persistence
- Basic on-page SEO, technical, and HTTP security-header checks
- SSRF-hardened outbound fetch: HTTP/HTTPS only, standard ports only, public IPv4 DNS validation, pinned-IP connections, redirect revalidation, 8-second socket timeout, and 1.5 MB response cap
- User-owned RLS policies for website, report, and scan-result data
- GitHub Actions typecheck, lint, and production-build workflow

## Connected infrastructure

- GitHub: https://github.com/akmglobaltech/webpulse
- Supabase project: \`webpulse\`
- Project ref: \`wnsoyprlawzbtclentwm\`
- Project URL: \`https://wnsoyprlawzbtclentwm.supabase.co\`
- Region: \`ap-southeast-1\` (Singapore)

The Supabase database includes profiles, websites, scan reports, scan results, subscriptions, usage logs, monitoring, and plan limits. RLS is enabled. Scanner write policies are separately applied and ownership-scoped.

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Local setup

1. Clone and install:

   \`\`\`bash
   git clone https://github.com/akmglobaltech/webpulse.git
   cd webpulse
   npm install
   \`\`\`

2. Copy \`.env.example\` to \`.env.local\`. Set \`NEXT_PUBLIC_SITE_URL\` to your local or production origin.

3. Start the app:

   \`\`\`bash
   npm run dev
   \`\`\`

4. Open http://localhost:3000, create an account, confirm your email if confirmation is enabled, then sign in.

Configure Supabase Auth → URL Configuration with your local and production site URLs. The allowed redirect URLs must include \`http://localhost:3000/auth/callback\` and your production \`/auth/callback\` URL. Configure SMTP for production email delivery.

Publishable keys are intended for browser use. Never put a Supabase secret/service-role key in a \`NEXT_PUBLIC_\` variable or commit privileged credentials to Git.

## Scripts

- \`npm run dev\` — local development
- \`npm run build\` — production build
- \`npm run start\` — production server
- \`npm run lint\` — ESLint
- \`npm run typecheck\` — TypeScript validation

## Scanner scope and limitations

The initial scanner performs 15 real checks covering title, meta description, H1, canonical, image alt text, HTML language, viewport, robots noindex, HTTP status, HTTPS, mixed content, CSP, HSTS, MIME sniffing protection, and clickjacking protection.

Important limitations:
- Only public IPv4 targets are supported. IPv6-only hosts are rejected.
- Only default HTTP/HTTPS ports are allowed.
- Redirects are revalidated and each connection is pinned to its resolved public IPv4 address.
- The scan is a technical diagnostic, not a Google ranking score.
- This initial release does not measure Lighthouse, PageSpeed, Core Web Vitals, full-site crawl depth, broken links, or JavaScript-rendered content.
- Per-account monthly quota is enforced by the database. Distributed per-IP throttling, background jobs, monitoring schedules, PDF export, paid-plan checkout, and billing webhooks are not yet implemented.

No fabricated scan scores or placeholder report data are shown.

## Product status

Authentication, the first live scan workflow, report persistence, and dashboard data are implemented in the repository. Production email delivery and redirect allowlists still require configuration in Supabase. Run the GitHub Actions checks and complete an end-to-end signup/scan test before public launch.

Proprietary — all rights reserved.
