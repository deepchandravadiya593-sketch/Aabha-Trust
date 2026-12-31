# Supabase setup — Aabha Trust

## 1. Database and owner role

The user reports that the initial migration and first owner `super_admin` role setup have already completed. Do not run the migration again unless intentionally setting up a new Supabase project.

## 2. GitHub Pages public configuration

In GitHub repository **Settings → Secrets and variables → Actions → Variables**, add:

```text
NEXT_PUBLIC_SUPABASE_URL = your Supabase project URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = your Supabase publishable key
```

These values are compiled into the browser application. The publishable key is intended for browser use and is safe to expose when RLS is correctly configured. Never add a Supabase secret/service-role key to GitHub variables, browser code or this repository.

## 3. Enable GitHub Pages deployment

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` or manually run the **Build and deploy Aabha Trust to GitHub Pages** workflow.
4. Check the Actions run. The build must pass before the site is considered deployed.

The current project-site build uses `/Aabha-Trust` as its base path. The eventual custom-domain build must use an empty base path.

## 4. Supabase Auth URL configuration

After GitHub Pages provides the actual production URL, open Supabase **Authentication → URL Configuration**:

- Set **Site URL** to the exact deployed origin.
- Add the exact production origin and the required auth callback redirect URL to **Redirect URLs**.
- Add the local development origin only if local development is used.

When a custom domain is connected later, update both Site URL and Redirect URLs to that real domain.

## 5. Admin access

The static website uses Supabase browser authentication. The admin pages query Supabase directly; Row Level Security and role-checking database functions remain the access-control boundary.

- Sign in at `/admin/login/` with the existing owner account.
- Accounts without an assigned staff role are signed out.
- There is no public admin registration page.
- Staff must receive only the minimum required role.

## Security notes

- Public clients cannot read or create donation records in the initial migration.
- A screenshot or typed UPI reference is not proof of payment.
- Never expose a secret/service-role key.
- Do not publish unverified registration, tax, address, contact, payment, impact or beneficiary information.


## 6. Project media and audit history (new migration)

Apply `supabase/migrations/202612310001_storage_audit.sql` once in **Supabase → SQL Editor** after the initial schema migration.

It creates the public-read / content-staff-write `aabha-project-media` Storage bucket (8 MB image limit) and adds privacy-conscious audit events for project, donation and enquiry changes. Audit metadata stores the action, record type, record ID and status only; it does not copy names, emails, phone numbers, messages or payment references.

After applying it:
1. Sign in with an account that has the `super_admin`, `admin` or `editor` role.
2. Open Admin → Projects → New project.
3. Upload an authorised JPG, PNG, WebP or AVIF cover image under 8 MB, or provide an existing public image URL.
4. Save as draft, review the project, then publish it from the project list.
5. A `super_admin` or `admin` can open Admin → Audit history.

If the migration has not been applied, media uploads and audit history will show a setup/permission error. The public website and existing forms remain separate from this optional migration.

## 7. Production launch checklist

- Replace all demo copy, placeholder contacts, sample project cards and stock imagery with Trust-approved material and properly licensed photographs.
- Confirm the Trust's legal identity, registration, governing documents, privacy contact and all applicable disclosures with qualified advisers.
- Complete and review the privacy, terms and donation policy before collecting real personal information.
- Do not enable donations until an approved payment provider / bank workflow, reconciliation procedure, receipts and refund handling are implemented and tested. The current public donation page is intentionally non-transactional.
- Add a transactional email provider through a server-side Supabase Edge Function or another trusted backend. Do not put email API keys in the browser or GitHub Pages assets.
- Test each staff role with a separate account and verify RLS from an unauthorised session.
