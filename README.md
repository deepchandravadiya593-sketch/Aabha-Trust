# Aabha Trust — Digital Platform

A premium, transparent and secure digital platform for Aabha Trust.

## Architecture

- **GitHub Pages** hosts the statically exported public website and browser-based staff workspace.
- **GitHub Actions** runs linting, TypeScript checks, builds the static export and deploys it to GitHub Pages.
- **Supabase** provides PostgreSQL, Auth, Row Level Security and (planned) Storage/Edge Functions.
- The browser uses only the Supabase project URL and publishable key. Never expose a secret/service-role key.

## Product scope

- Public trust website: Home, About, Our Work, Transparency, Donate, Partner, Volunteer and Contact.
- Staff workspace: sign-in, enquiry review, project drafting and publishing, protected by Supabase RLS.
- Donation records remain private and must be reconciled against actual bank/payment records. Payment screenshots alone are not verification.

## Local development

1. Install Node.js 20.9 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set the Supabase URL and publishable key.
4. Run `npm run dev`.

For local development, leave `NEXT_PUBLIC_BASE_PATH` unset.

## GitHub Pages deployment

The workflow currently builds for the repository project-site path `/Aabha-Trust`.

1. In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
2. Open **Settings → Secrets and variables → Actions → Variables**.
3. Add `NEXT_PUBLIC_SUPABASE_URL` with the Supabase project URL.
4. Add `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` with the Supabase publishable key. This is a public browser key, not a secret/service-role key.
5. Push to `main` or run the **Build and deploy Aabha Trust to GitHub Pages** workflow.
6. Open the Pages URL shown in the workflow deployment environment.

When a custom domain is purchased, add it under **Settings → Pages → Custom domain**, configure the DNS records GitHub shows, and change the workflow's `NEXT_PUBLIC_BASE_PATH` from `/Aabha-Trust` to an empty value. Then update Supabase Authentication → URL Configuration with the real domain and redirect URLs.

## Trust and data integrity

No legal identity, registration, tax status, donation figures, beneficiary stories, UPI details or impact statistics are fabricated. These must be supplied and verified by the Trust. Legal/privacy copy must be reviewed before production use.
