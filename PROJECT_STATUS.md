# Aabha Trust — Project Status

## Current phase
**Phase 4 — GitHub Pages static-hosting migration implemented in source; deployment validation pending.**

## Completed in the repository
- Responsive public website and shared layout.
- Next.js static export configuration with a repository-site base path.
- GitHub Actions workflow for lint, type-check, static build and GitHub Pages deployment.
- Supabase initial SQL migration and setup guide.
- Browser Supabase client integration.
- Staff-only email/password sign-in with database role check.
- Browser-based staff overview, enquiry inbox, project list and draft creation.
- Admin data access remains governed by Supabase Row Level Security.
- Server-only Next.js middleware, server actions and sign-out route removed for static hosting compatibility.

## Supabase database
- Profiles linked to Supabase Auth users.
- Protected role assignments: super_admin, admin, editor and finance.
- Publicly readable published projects; content staff manage project records.
- Private donation records; finance/admin roles can review them.
- Public volunteer, partner and contact submissions; staff-only review.
- Admin-readable audit log table.
- RLS enabled for every application table.

## Manual setup / deployment still required
1. The user reports that the migration and first owner role setup were completed.
2. In GitHub **Settings → Pages**, choose **GitHub Actions** as the deployment source.
3. Add repository Actions variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
4. Run the deployment workflow and inspect build/deploy results.
5. Set Supabase Authentication → URL Configuration to the actual GitHub Pages URL, including its auth redirect URL.
6. Verify owner login and all staff-role paths on the deployed site.

## Not implemented yet
- Public contact, volunteer and partner form submission UI and spam controls.
- Donation review and verification screen.
- Donation creation, receipts and payment integration.
- Project media storage and upload policies.
- Audit-log event writing and audit history screen.
- Email notifications, backups and operational monitoring.
- Final legal/privacy copy and verified trust identity/payment details.

## Integrity and security
- Never expose Supabase secret/service-role keys in browser code or GitHub.
- Supabase RLS is the security boundary; hiding a page or button is not access control.
- Never mark a donation verified based only on a screenshot or user-entered reference.
- GitHub Actions/build status must be checked before claiming the code has passed validation.
