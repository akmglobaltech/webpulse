# WEBPULSE

Website intelligence for founders, marketers, and agencies.

WEBPULSE is being built as a full SaaS platform with Free and Pro plans. The initial stack is Next.js App Router, TypeScript, Supabase (Postgres + Auth), and Vercel.

## Current status

This is the initial application scaffold. The Supabase project and its initial database schema already exist. Website scanning, billing, monitoring, and report generation are not implemented yet.

## Requirements
- Node.js 20.9+
- npm 10+

## Local setup
1. Clone this repository.
2. Install dependencies: `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set the Supabase project URL and publishable key. Never add secret/service-role keys to browser environment variables.
5. Start the development server: `npm run dev`.

Open http://localhost:3000.

## Environment variables
| Variable | Description |
| --- | --- |
| NEXT_PUBLIC_SUPABASE_URL | Supabase project URL |
| NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY | Supabase publishable key |

## Security
The website analyzer will fetch user-submitted URLs. Before enabling scans, implement strict SSRF protections: validate every DNS result and redirect, block loopback/private/link-local/reserved IP ranges and cloud metadata endpoints, enforce protocol/port allowlists, and apply connection/read timeouts and response-size limits. Never expose Supabase secret/service-role keys.

## Planned modules
- Website and technical SEO analysis
- On-page checks
- SSL, security, DNS, and domain intelligence
- Performance diagnostics
- PDF reports
- Website monitoring
- Free/Pro usage limits and subscriptions

The diagnostic score is an internal WEBPULSE metric, not a Google ranking score.
