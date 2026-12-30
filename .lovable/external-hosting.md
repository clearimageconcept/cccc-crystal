# CIROAS migration to the owner's Supabase and Vercel

## Status

The owner chose a separate Supabase backend and GitHub/Vercel hosting. The previously supplied project is for the live product, not the waitlist, and is no longer the migration destination. The new waitlist destination is https://btizazkhbadzhggchlob.supabase.co. Its public key successfully read auth settings (HTTP 200) on 2026-12-30; Google sign-in is disabled. This verifies public configuration only, not tables, permissions, sign-in or writes. No external migration or deployment has been performed, and the current Lovable Cloud connection remains unchanged. Do not delete the current Cloud database or send waitlist data to the live-product project.

The new waitlist destination public publishable key is `sb_publishable_zFR0S6kEj_ee5YxdOKcFsQ_c9MGzkvH`. This public key cannot execute schema changes. The previously supplied key belongs to the live-product project and must not be used. Secure administrative access to the new destination is still needed before tables can be created there.

The owner confirmed on 2026-12-29 that the Cloud export has not been downloaded yet. The next step is to start and download it using the Lovable UI below. Keep the archive private: it contains account data and password hashes. Do not share a public download link or commit it to GitHub.

## Preserve and export

Use More → Database → Manage → Settings → Export data in Lovable. Start the Database export and download the completed archive from its emailed link or More → Storage. Keep it outside Lovable. It contains the database structure, data and user accounts with password hashes. It excludes secrets, sign-in provider settings and storage files. Do not remove Cloud.

## Source dependencies confirmed in code

- Five application tables: waitlist, user_roles, referral_shares, dashboard_viewers and waitlist_weekly_reports.
- The first checked-in Drizzle migration alters an existing waitlist table. The checked-in migration set alone is not a complete fresh-database bootstrap; use the full exported schema rather than blindly replaying it over a restored database.
- Public signup, demo requests and referral actions use server functions. Privileged writes need a server-only credential for the destination backend; never expose it in browser variables.
- Google sign-in currently uses Lovable's Cloud sign-in helper. It needs adaptation to the destination Supabase provider setup before external sign-in is considered ready.
- Welcome and owner emails read RESEND_API_KEY on the server; configure a separately supplied Resend key on Vercel. Do not assume the managed connector secret is exported.
- Weekly summaries use Lovable AI Gateway. Moving off Cloud requires a separately verified AI integration; do not assume credentials or model access transfer.
- The weekly-waitlist App Workflow runs Monday at 09:00 UTC, with one inference attempt. Workflow portability to external hosting is unverified. Preserve the existing schedule until a destination scheduler and its credentials are tested; avoid duplicate report generation at cutover.
- Media pointers currently use Lovable asset URLs. Verify all logo, phone, social and avatar images on Vercel; relative /__l5e/assets-v1 paths cannot be assumed to work there.
- vite.config.ts uses Lovable's TanStack configuration wrapper. Verify the actual Vercel server output rather than treating this app as a static frontend.

## Destination preparation

The fresh-project setup SQL is saved in `.lovable/waitlist-external-schema.sql` and provided to the owner as `ciroas-waitlist-schema.sql`. PostgreSQL syntax parsing passed for all 83 statements. It creates the five application tables and the existing guarded dashboard functions, including 7/30-day overview totals and safe weekly reports. It refuses to proceed if any application table already exists. It has not been applied or tested against a destination database. The public key does not provide schema-creation access; the owner can execute it in the new Supabase project's SQL Editor. It creates no auth accounts and imports no existing data. Owner role assignment only runs for an already confirmed owner account; repeat that final statement after real owner sign-in if necessary. Do not replay this bootstrap over a restored Cloud export.

1. Obtain the owner's Supabase project URL and publishable key. Store private destination credentials only in secure environment settings, never chat or Git.
2. Restore the exported archive into a separate destination using the documented PostgreSQL restore process. Preserve UUIDs and relationships. Do not apply the existing CREATE migrations a second time over the restored schema.
3. Verify tables, constraints, grants, RLS and guarded aggregate functions. Only the approved owner may read raw signup/referral data; invited viewers see totals and safe weekly summaries. Confirm the owner's role survived the account restore.
4. Configure Google sign-in and allowed callback URLs at the destination; verify owner and real invited-viewer sessions.
5. Configure external email, AI and scheduling services before claiming feature parity.

## Vercel test deployment

Connect the synced GitHub repository to a separate Vercel test deployment. The documented TanStack Start setup uses Node.js 22, npm run build and no output-directory override; verify compatibility with this project's wrapper and generated output.

Set these destination values in Vercel:

| Scope | Names |
| --- | --- |
| Browser build | VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, VITE_SUPABASE_PROJECT_ID |
| Server | SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_PROJECT_ID |
| Private server writes | SUPABASE_SERVICE_ROLE_KEY from the owner's destination project only |
| Email | RESEND_API_KEY supplied independently |

Never copy a Lovable Cloud service-role key: it is not available to the owner. Never prefix a private key with VITE_. Rebuild when browser variables change.

## Verification and cutover

Test page refresh, all images, Google sign-in, owner and viewer permissions, 7/30-day totals, signup persistence, duplicates, welcome/owner emails, demo requests, referral attribution and saved weekly summaries. Test scheduled summaries separately. No test should weaken permissions or expose signup details.

After feature parity is verified, coordinate a final data export/restore and traffic switch so recent signups are not lost. Keep the existing Cloud backend and export intact until the destination is proven. The Lovable project's managed connection has not been changed.