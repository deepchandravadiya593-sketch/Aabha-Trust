# Aabha Trust — Project Status

## Current phase
**Phase 3 — Staff authentication and admin overview implemented; live deployment/configuration and validation pending.**

## Completed in the repository
- Next.js App Router and TypeScript project structure.
- Responsive public website pages and shared layout.
- GitHub Actions workflow for lint, type-check and production build.
- Supabase initial SQL migration and setup guide.
- Supabase JS and SSR dependencies.
- Browser and cookie-aware server Supabase client helpers.
- Next.js middleware to refresh cookie-backed Supabase sessions.
- Staff-only email/password sign-in at `/admin/login`.
- Protected staff overview at `/admin`, with role-gated summary counts.
- Sign-out route.
- Admin workspace responsive styling.

## Supabase database
- Profiles linked to Supabase Auth users.
- Protected role assignments: super_admin, admin, editor and finance.
- Publicly readable published projects; content staff manage project records.
- Private donation records; finance/admin roles can review them.
- Public volunteer, partner and contact submissions; staff-only review.
- Admin-readable audit log table.
- RLS enabled for every application table.

## Manual setup / deployment still required
1. The user has reported that the migration and first owner role setup were completed.
2. Add the Supabase URL and publishable key as hosting environment variables.
3. Once a production URL exists, configure Supabase Authentication → URL Configuration.
4. Verify owner login against the deployed application.

## Not implemented yet
- Dedicated screens for project CRUD and enquiry management.
- Server-side donation creation, verification, receipts and payment integration.
- Storage buckets and policies for project media/documents.
- Email notifications, spam controls, backups and operational monitoring.
- Final legal/privacy copy and verified trust identity/payment details.

## Integrity and security
- Never expose Supabase secret keys in browser code or GitHub.
- Never mark a donation verified based only on a screenshot or user-entered reference.
- Public clients cannot read or create donation records in the initial schema.
- Do not publish unverified registration, tax, address, contact, payment, impact or beneficiary information.
- GitHub Actions/build status must be checked before claiming the code has passed validation.
