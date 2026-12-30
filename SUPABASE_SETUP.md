# Supabase setup — Aabha Trust

## 1. Apply the database migration

1. Open the Supabase project dashboard for this project.
2. In the left sidebar, open **SQL Editor**.
3. Choose **New query**.
4. Open `supabase/migrations/202612300001_initial_schema.sql` in this repository.
5. Copy the complete SQL file into the SQL Editor and click **Run**.
6. Confirm the query completes without an error. Do not run only selected sections.

The migration creates profiles, protected user roles, public project listings, private donation records, volunteer/partner/contact submissions, audit logs, triggers, and Row Level Security policies.

## 2. Create the first owner/admin account

1. In Supabase, open **Authentication → Users**.
2. Create or invite the email account that will own the trust admin panel. Use an email address you control.
3. Confirm the account exists and copy its **User UID**.
4. In SQL Editor, run the following query after replacing the placeholder with that exact UID:

```sql
insert into public.user_roles (user_id, role)
values ('REPLACE-WITH-YOUR-AUTH-USER-UUID', 'super_admin')
on conflict (user_id, role) do nothing;
```

Do not give anyone else the `super_admin` role. Add other staff later with the minimum required role: `admin`, `editor`, or `finance`.

## 3. Add the public project settings to the deployment

Set these environment variables in the hosting provider (and in a local `.env.local` file if running locally):

```env
NEXT_PUBLIC_SUPABASE_URL=https://kxkdehvuravlcncscsfc.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

The publishable key is allowed in browser code. Do not put a Supabase secret key in a `NEXT_PUBLIC_*` variable or commit it to GitHub. The current website does not need a secret key in the browser.

## 4. Auth settings to check

In **Authentication → URL Configuration**:
- Set the Site URL to the deployed website URL once deployment exists.
- Add the deployed website URL and local development callback URLs to Redirect URLs when needed.

For the first setup, do not enable public admin sign-up. Admin accounts must be created/invited by the project owner.

## Security notes

- The migration intentionally does not allow public clients to create or read donation records. A future server-side payment workflow must create donation records only after manual reconciliation or a verified payment-provider callback.
- A screenshot or typed UPI reference is not proof of payment.
- The migration does not invent the trust's legal registration details, payment details, address, or official contact information.
- Apply this migration only once to a new project. If it fails, stop and share the exact error; do not repeatedly run partial SQL.
