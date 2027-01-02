# 108 in motion — Studio

The single-page Studio website for **108 in motion**: storytelling websites,
SEO and GEO, interactive experiences, custom software, and workflow automation.
The public site is configured for [studio.mvsingh.in](https://studio.mvsingh.in).

Built with Next.js App Router, React, TypeScript, Tailwind CSS, Motion, and
Supabase. Geist and Fraunces are self-hosted with `next/font/local`.

For the momentum-loop integration and original source locations, see
[Momentum loop notes](docs/momentum-loop-preview.md).

## Local development

Run commands from `my-studio/`. The repository declares **pnpm 11.2.2** and
includes `pnpm-lock.yaml`; recent local verification used **Node.js 24.13.0**.

```bash
pnpm install
```

Create `.env.local` using the environment settings below, then start the app:

```bash
pnpm dev
```

Open [localhost:3000](http://localhost:3000), or use another port:

```bash
pnpm dev --port 3008
```

### Environment settings

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-public-anon-key

# Optional: profile/project owner; defaults to mvsingh.
NEXT_PUBLIC_OWNER_USERNAME=mvsingh

# Optional: trusted Forge origin for private previews; defaults to this host.
NEXT_PUBLIC_SITE_CONTROL_ADMIN_ORIGIN=https://mvsingh.in
```

Use the existing shared Supabase project for access to historical enquiries and
website settings. Environment files are ignored by Git. Keep service-role keys
and database passwords out of browser code and `NEXT_PUBLIC_` variables.

### Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the completed production build |
| `pnpm exec tsc --noEmit` | Check TypeScript |
| `pnpm lint` | Run ESLint |

## Website structure

All seven navigation destinations belong to the homepage. Navigation jumps
straight to the beginning of a group, updates browser history, and highlights the
active group as the visitor scrolls.

| Navigation | Anchor | Content |
| --- | --- | --- |
| Home Page | `#top` | Service orbit and living-atlas opening scenes |
| Our Approach | `#approach` | Story listening and growth journey, sections 01–02 |
| User Stories | `#user-stories` | Examples and audience cards, sections 03–04 |
| Services | `#services` | “What we bring together” and service demonstrations |
| Our reason | `#our-reason` | “Our reason for moving” statement |
| Pricing | `#pricing` | Package cards, estimates, and currency selection |
| Contact | `#contact` | Enquiry form, sample enquiries, and Q&A |

Announcement Studio now lives in the signed-in **Portfolio → Forge → Studio**
workspace at `/forge/studio`. The former public `/announcements` route redirects
to that workspace. All editing, theme and colour controls, project files, PNG and
Full HD/4K video exports are maintained in the Portfolio repository. No editor or
video-encoding dependency ships from this public website. See Portfolio's
`docs/announcement-studio.md` for the workflow.

Legacy section URLs redirect to homepage anchors. Pricing and Contact share form
state, so choosing a package retains its tier and estimate currency.

Desktop navigation uses larger labels; the mobile menu is a full-screen index
with keyboard focus handling and direct section jumps. The home scene offers
animated and still versions, with reduced-motion support. Audience and pricing
cards support pointer, touch, and keyboard interaction. In light mode, audience
cards use clear photography and opaque reading panels on both faces.

See [navigation details](docs/single-page-navigation.md) and
[appearance notes](docs/studio-appearance.md).

## Enquiries and records

The contact form uses the existing Supabase **`public.contact_submissions`**
table, with **`source = 'studio'`**. Sample queries populate editable message
text; selecting one does not submit the form. Package and active-offer context is
included when applicable. There is no automatic enquiry email or reply in the
form implementation.

Access records through either:

- The existing Forge account on the portfolio host: **`/forge/tech/queries`**,
  using the **Studio** filter or **All**.
- Supabase **Table Editor → contact_submissions**, filtered by `source = studio`.

The inbox lives in the sibling `portfolio` application. Database access depends
on its authentication and table policies; the public connection settings are
not an admin login. [Enquiry documentation](docs/contact-enquiries.md) includes
storage fields, historical verification, and the legacy policy review notes.

## Themes, festivals, and offers

Studio reads safe published settings from **`/api/site-control`** using the
constant site key `studio`. The publication engine is enabled for Studio, with a
registry and shared contract prepared for future sites.

The existing Forge portal is maintained in **`../../portfolio`**, separately
from this public application:

| Forge route | Purpose |
| --- | --- |
| `/forge/login` | Existing account sign-in |
| `/forge/tech` | Website overview and event reminders |
| `/forge/site-control` | Theme, event, pricing, contact, preview, and history controls |
| `/forge/tech/queries` | Enquiry inbox |

- Drafts, private previews, and published settings are separate. Selecting or
  editing a theme/event updates its connected preview without publishing it.
- Festival dates create dashboard reminders. **Activation is manual. An active
  event, its effects, and its discounts remain live until manually stopped.**
- The catalogue includes 13 festival starters and 14 effect choices, including
  Diwali diyas, Holi colour clouds, and Baisakhi wheat. Movable festival dates are
  editable and year-specific; review the regional date before activation.
- Base pricing and selected package discounts are configurable. Displayed
  estimates use INR as their base and support currency conversion with fallback
  rates. These controls do not implement checkout or billing.
- The **Contact** tab manages up to five labelled emails and five phone numbers.
  Save a draft, review the private preview, then choose **Publish contact details**.
  Listings appear in Contact, the footer and mobile navigation. Existing snapshots
  retain `hello@mvsingh.in` until contact details are explicitly published; no phone
  number is assumed. These listings are separate from visitor enquiries.
- Forge has account-specific light/dark mode, a profile notification drawer,
  and isolated desktop/mobile previews for its main-site content editors.

For local Forge → Studio previews, set `NEXT_PUBLIC_STUDIO_PREVIEW_ORIGIN` in
**the portfolio app's** environment to the local Studio URL, such as
`http://localhost:3008`. The preview address can also be edited in Forge.

Settings use `website_workspaces`, `website_publications`,
`website_publication_history`, and `website_notice_receipts`. The shared
`core.ts` contract must stay identical in Studio and Forge. Public consumers
refresh while visible and retain their last good publication during outages.

See [Studio adapter documentation](docs/site-control.md),
[confirmed scope](docs/site-control-scope.md), and the
[complete Forge/database guide](../../portfolio/docs/website-control.md).

## Project map

| Location | Responsibility |
| --- | --- |
| `app/page.tsx` | Homepage section composition |
| `app/layout.tsx` | Fonts, metadata, identity, and initial published theme |
| `app/globals.css` | Site styling, responsive layout, and theme-aware treatments |
| `app/[section]/page.tsx` | Legacy URL redirects |
| `components/experience/` | Navigation, scenes, reels, cards, pricing, and contact UI |
| `components/site-control/` | Campaign banners and festival decorations |
| `context/site-control.tsx` | Published settings and trusted private previews |
| `lib/site-control/` | Shared contract, validation, theme mapping, and public reads |
| `lib/studio-content.ts` | Navigation/content data and package defaults |
| `lib/package-pricing.ts` | Estimate, discount, and currency calculations |
| `lib/contact-enquiries.ts` | Sample enquiry helpers |
| `public/assets/` | Story images, illustrations, and recordings |
| `public/brand/` | Vector logo masters and concept assets |
| `app/fonts/` | Local font files and licences |
| `docs/` | Workflows, design notes, audits, and verification records |
| `archive/` | Preserved earlier design iterations |

The header and compact footer wordmark use the outlined 108/spark artwork.
The hero emblem and closing footer illustration use the original momentum loop.
The alternate **Orbit** logo remains a concept asset and is not applied
to the website. Its preview is retained in `docs/brand/orbit-concept.html`.

## Verification and deployment

Run TypeScript, relevant lint checks, and a production build after code changes.
Review motion, keyboard navigation, touch interaction, and theme contrast in a
browser when changing interactive or visual components.

Recorded verification includes Chromium and WebKit at desktop, tablet, phone,
and landscape sizes, plus reduced-motion and keyboard checks. Enquiry responses
and publication writes in browser workflows were simulated or isolated from
production records. Firefox and every individual browser/device were not tested.

- [Website quality review and Lighthouse reports](docs/quality-review.md)
- [Theme, festival, and Forge verification](docs/site-control-verification.json)
- [Appearance and logo verification](docs/studio-appearance-verification.json)
- [Light-mode audience card verification](docs/user-stories-contrast-verification.json)
- [Local font sources and licences](app/fonts/README.md)

Lighthouse scores in those reports are dated local production-build results,
not a guarantee of live-site performance or complete accessibility conformance.

The previous rollout notes report the three original website-control migrations
installed, with Studio and Forge frontend deployment still pending. Deploy the
Studio and portfolio/Forge apps separately with their matching environment and
preview-origin configuration. Review the migration guide before changing a
shared database: contact listings additionally require `20261228000000_website_contact_details.sql`.
Older unrelated pending migrations were deliberately left
unapplied during this work.
