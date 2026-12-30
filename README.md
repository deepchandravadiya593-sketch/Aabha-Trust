# Aabha Trust — Digital Platform

A premium, transparent and secure digital platform for Aabha Trust.

## Product scope

- Public trust website: Home, About, Our Work, Transparency, Donate, Partner, Volunteer and Contact.
- Manual UPI QR donation submission with independent administrator verification.
- Secure donor document access and acknowledgement generation after approval.
- Private role-based administration for donations, projects, reports and website content.

## Technology

- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase PostgreSQL, Auth and private Storage
- Server-side validation and role-based access control

## Development status

**Phase 1 — Foundation:** in progress.

The repository is being built incrementally. Do not treat unimplemented workflows as production-ready. No legal identity, registration, tax status, donation figures, beneficiary stories, UPI details or impact statistics are fabricated; these must be supplied and verified by the Trust.

## Local development

1. Install Node.js 20.9 or later.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the required Supabase values.
4. Run `npm run dev`.

Supabase schema and security policies will be introduced through versioned migrations in a later implementation phase.
