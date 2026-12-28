# Studio enquiries

## Storage and configuration

The single-page contact form at `/#contact` writes to the existing
Supabase `public.contact_submissions` table. The previous studio website used
the same table. No records were moved and no schema was changed for this redesign.
Pricing lives at `/#pricing` and shares the form state, so selecting a tier carries
its package and currency into Contact. The old `/contact` and `/packages` URLs
redirect to their respective sections.

The local `.env` contains `NEXT_PUBLIC_SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_ANON_KEY`. Both match the portfolio app's configuration.
These are the public project connection settings, not an administrator login.
Never put a service-role key in a `NEXT_PUBLIC_` variable.

Verification on 22 December 2026: the configured Supabase REST endpoint returned
HTTP 200 for a zero-row projection of all eight expected columns. The Auth
settings endpoint also returned HTTP 200 with email login enabled. This verifies
the connection and table shape, not an end-to-end production insert or the
deployed host's environment variables. No real enquiry was submitted during testing.

## Accessing records

1. Sign in to the existing portfolio's admin/Forge account.
2. Open `/forge/tech/queries` on the portfolio host (`mvsingh.in`). The route
   exists in `portfolio/src/app/forge/tech/queries/page.tsx` and renders
   `portfolio/src/views/forge/Queries.tsx`.
3. Use **All** to include studio enquiries. The historical inbox has Portfolio
   and Brand tabs but no Studio tab, and its badge fallback labels studio rows
   as Portfolio. The rows themselves still have `source = 'studio'`.

Alternatively, sign in to the Supabase dashboard, select the configured project,
open **Table Editor → contact_submissions**, and filter `source` to `studio`.
The project dashboard is
<https://supabase.com/dashboard/project/tkqdibphbiidqnaxyflo>.

The portfolio's `/admin/dashboard` is the user/payment administration area;
the current enquiry inbox is under `/forge/tech/queries`.

## What is saved

| Column | Form value |
| --- | --- |
| `name` | Visitor's trimmed name |
| `email` | Visitor's trimmed email |
| `project_role` | Work/business, or null |
| `message` | Editable enquiry; selected package and estimate currency are prefixed when provided |
| `source` | `studio` |
| `id`, `created_at`, `is_read` | Existing database defaults; the inbox updates `is_read` |

The selected starter is plain editable message content. Selecting one does not
submit anything. No email notification or automatic reply is configured in the
form code; submissions are stored for review and manual follow-up.

## Before redesigning or exposing an inbox

The historical migration `20260507000000_contact_submissions.sql` enables RLS,
allows public inserts, and permits **all authenticated users** to select/update
rows. The old Forge inbox's guard checks only for a session. Public email signup
is enabled in the project's current Auth settings. The live database policies
cannot be inspected with the public key used for this check; verify and restrict
read/update policies to the owner/admin before relying on an inbox as private.
A client-side admin check alone does not restrict direct database access.

Keep the shared table and historical data when updating those policies. An
owner-authorized Supabase dashboard session or migration connection is needed
to inspect/change them; neither is supplied by the public connection settings.

## Redesign validation

The browser checks cover mobile/desktop examples, retaining custom text,
duplicate-example clicks, failure recovery, successful field resets, package
metadata, and the `/packages` variant. Submission responses are intercepted in
the test browser so the checks do not create production records.
