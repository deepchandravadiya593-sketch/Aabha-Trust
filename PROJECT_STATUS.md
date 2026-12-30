# Aabha Trust — Project Status

## Current phase
**Phase 2 — Supabase database foundation: migration prepared; manual application pending.**

## Completed in the repository
- Next.js App Router and TypeScript project structure.
- Tailwind CSS v4 integration and responsive public website pages.
- Shared navigation/footer and public routes for About, Our Work, Transparency, Donate, Contact, Partnerships and Volunteers.
- Privacy, terms and donation-policy placeholder routes.
- GitHub Actions workflow for lint, type-check and production build.
- Supabase initial SQL migration at `supabase/migrations/202612300001_initial_schema.sql`.
- Supabase setup guide at `SUPABASE_SETUP.md`.
- Environment variable template uses the current publishable/secret key naming.

## Supabase migration scope
- Profiles linked to Supabase Auth users.
- Protected role assignments: super_admin, admin, editor and finance.
- Publicly readable published projects; content staff manage project records.
- Private donation records; finance/admin roles can review them.
- Public volunteer, partner and contact submissions; staff-only review.
- Admin-readable audit log table.
- RLS enabled for every application table.
- Role helper functions and Auth profile trigger.

## Manual Supabase setup still required
1. Run the initial SQL migration in the Supabase SQL Editor.
2. Create the first owner account under Authentication → Users.
3. Assign that account the `super_admin` role using the one-time SQL in `SUPABASE_SETUP.md`.
4. Add the project URL and publishable key to the hosting provider's environment variables.

## Not implemented yet
- Admin sign-in screens and protected admin dashboard.
- Server-side donation creation, verification, receipts and payment integration.
- Storage buckets and policies for project media/documents.
- Email notifications, spam controls, backups and operational monitoring.
- Final legal/privacy copy and verified trust identity/payment details.

## Integrity and security
- Never expose Supabase secret keys in browser code or GitHub.
- Never mark a donation verified based only on a screenshot or user-entered reference.
- Public clients cannot read or create donation records in the initial schema.
- Do not publish unverified registration, tax, address, contact, payment, impact or beneficiary information.
- The migration has not yet been executed against the live Supabase project; database success is not claimed until the user runs it and confirms the result.
