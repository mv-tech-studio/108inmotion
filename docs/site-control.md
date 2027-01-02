# Studio-only theme and festival adapter

The new publication engine is mounted only on Studio. The existing Forge admin
manages its private drafts at `/forge/site-control`, with a shared design across
all existing editor pages. Other sites are supported by the reusable registry and
adapters, but must be explicitly registered/enabled before use. The main public
portfolio does not load Studio's publication settings.

Dates never activate or end an event. The dashboard recommends festivals and
notifies the owner when an active event has passed its date. Its palette, effects,
banner and discounts remain live until the owner explicitly stops it. Historical
`autoEnd` fields do not trigger expiry; new drafts must use manual stop.

There are 13 festival starters and 14 optional effect choices. Diwali uses glowing
diyas, Holi uses soft colour clouds and Baisakhi uses swaying wheat, each with a
matching palette. Additional templates cover Christmas, New Year, national days,
Raksha Bandhan, Ganesh Chaturthi, Onam, Navratri, Dussehra and Gurpurab. Movable
festivals use editable, year-specific 2027 dates rather than annual fixed-date
recurrence. Check the selected regional calendar before activating.

Effects respect pause and reduced motion, use a limited number of decorative
elements and never intercept input. Private previews block enquiry submissions.
No festival, theme or sale is published automatically by installation or tests.

## Files

- `lib/site-control/core.ts`: palettes, festival/effect catalogue, validation,
  reminders, manual event lifetime and discount calculations. Keep it identical
  to the admin's `src/lib/site-control/core.ts`.
- `lib/site-control/server.ts` and `app/api/site-control/route.ts`: read only the
  safe published columns for the constant `studio` site key.
- `context/site-control.tsx`: publication state, trusted previews and 30-second
  visible-tab refresh. Older responses cannot overwrite newer revisions.
- `lib/site-control/theme.ts` and `theme-tokens.json`: map the palette across UI
  and SVG accents. Original colours remain exact fallbacks; photos/videos retain
  their content colours.
- `components/site-control/event-effects.tsx` and its CSS: festive motifs.
- `components/site-control/campaign-layer.tsx`: decoration and announcements.
- Pricing cards, `lib/package-pricing.ts` and the enquiry form: normal INR ranges,
  selected event reductions, currency conversion and offer context in enquiries.

## Rollout

All three feature migrations are installed and recorded in the configured
Supabase project. The registry confirms `studio: true`, `portfolio: false`, with
zero public publications. The previously pending null-argument guard is resolved.
Both the Studio and portfolio/Forge frontend builds still require deployment.

The trusted preview origin defaults to `https://mvsingh.in`; override
`NEXT_PUBLIC_SITE_CONTROL_ADMIN_ORIGIN` for another admin host. Localhost previews
work between the local apps. Both deployed adapters must be current for production
previews. Public consumers keep their last good publication during an outage.

The complete workflow, permissions, festival date sources and instructions for
future sites are in `portfolio/docs/website-control.md`. The confirmed task scope
is [site-control-scope.md](./site-control-scope.md).

## Verification

The current verification artifact is
[site-control-verification.json](./site-control-verification.json). It records
54 editor checks: nine routes, three viewport sizes, Chromium and WebKit, plus
keyboard/focus checks for create/edit dialogs. Tested editor screens/dialogs have
zero automated WCAG violations. Nine palettes pass the contrast/name checks.
Diwali, Holi and Baisakhi pass private-preview, pause, reduced-motion, mobile,
activation and manual-stop checks in both browsers; events remain active even
when the test date is years beyond their end date.

Both production builds, Studio's full type check, Forge's strict feature type
check, feature/editor lint and isolated database regression tests pass. The
isolated local Lighthouse run scores 100 in performance, accessibility, best
practices and SEO on desktop and mobile (mobile LCP 1.4s, CLS 0). These are lab
results, not guarantees for every device or network. Forge's broader repository
still has the documented pre-existing errors outside this feature.

## Website contact listings

Open **Forge → Website configuration → Contact** (`/forge/site-control`). Add,
edit or remove up to five labelled email addresses and five labelled phone numbers.
Include country codes for international calls. Duplicate/invalid entries prevent
saving. Save the draft, review **Preview contact details**, then explicitly choose
**Publish contact details** and confirm. Saving and previewing never publish.
The first email is the enquiry form's failure fallback; empty lists leave the form
available without an email/phone listing. Listing changes update the Contact
section, footer and mobile menu with clickable email/telephone links.

Optional `contact: { emails: [{label,value}], phones: [{label,value}] }` is stored
in the existing version-1 draft/publication JSON. Legacy Studio snapshots fall
back to `hello@mvsingh.in` with no phone; other sites default to empty lists.
Enquiry records remain in `contact_submissions` and are unrelated to these public
business listings. Contact publication has the same ownership, draft/live revision
checks, confirmation and history/restore support as the other settings. Publishing
other settings preserves published contact details. Restoring an old snapshot
without contact details restores that site's default listing.

Migration `20261228000000_website_contact_details.sql` adds contact validation and
an explicit `contact` publish action. Apply only this additive migration to a
project already running the three website-control migrations; do not apply older,
unrelated pending migrations. It does not change any saved or live contact values.
