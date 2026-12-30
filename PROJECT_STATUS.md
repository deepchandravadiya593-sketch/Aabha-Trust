# Aabha Trust — Project Status

## Current phase

**Phase 1 — Project foundation and public website shell: in progress**

## Completed in the repository

- Next.js App Router and TypeScript project structure.
- Tailwind CSS v4 integration.
- Premium visual system based on the approved forest-green, ivory, champagne-gold and charcoal palette.
- Responsive navigation and shared footer.
- Editorial homepage and public route shells for About, Our Work, Transparency, Donate, Contact, Partnerships and Volunteers.
- Privacy, terms and donation-policy placeholder routes.
- Custom not-found page.
- Environment variable example file with server-only secret separation.
- GitHub Actions workflow for lint and production-build checks.

## Important data integrity rules

- No legal registration details, tax status, official address, contact details, UPI identifiers, donation QR, financial totals, beneficiary stories or impact figures have been invented.
- The donation page does not accept or imply payment until the Trust supplies and verifies official payment details.
- A screenshot must never be treated as proof of payment.
- Receipt and tax acknowledgement eligibility must be verified before implementation.

## Next implementation phases

1. **Foundation hardening:** dependency lockfile, type-check script, CI verification and Supabase project configuration.
2. **Supabase schema:** relational migrations, admin roles, RLS policies, storage buckets and audit logging.
3. **Admin authentication:** secure first-admin bootstrap, role-based access and dashboard shell.
4. **Content management:** projects, media, team, reports and public content.
5. **Donation workflow:** donor submission, private screenshot storage, duplicate UTR protection, manual verification, approval and secure document access.
6. **Documents and notifications:** server-generated acknowledgement PDFs and optional transactional email.
7. **Testing and deployment:** functional, security and responsive tests; Vercel and Supabase production configuration.

## Required Trust inputs before production

- Exact legal name and registration evidence.
- Approved logo and authentic photographs with consent.
- Mission, vision, founding story and authorised team profiles.
- Verified address, phone, email and social accounts.
- Official UPI QR, UPI ID and beneficiary name, independently checked.
- Applicable tax approvals and foreign contribution position.
- Approved financial reports and donation receipt wording.
- Named authorised administrators and their role assignments.

## Verification status

The source files have been committed to GitHub. The GitHub Actions workflow has been added, but no successful CI run has yet been confirmed. Do not treat this project as production-ready until CI, security review and the full donation workflow have been tested.
