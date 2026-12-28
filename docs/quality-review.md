# Website quality review — 23 December 2026

Reviewed the complete homepage: Home, Our Approach (01–02), User Stories
(03–04), Services and its seven demonstrations, Our reason, Pricing, Contact,
Q&A, navigation, footer and legacy redirects.

## Lighthouse results

Audited a **production build**, served locally with `next start`, using
Lighthouse 13.9.1. Three final runs were made sequentially, with no other test
browsers running. The final scores below are medians, rather than the best run.

| Category | Mobile before | Mobile final median | Desktop before | Desktop final median |
| --- | ---: | ---: | ---: | ---: |
| Performance | 64 | 100 | 97 | 100 |
| Accessibility | 100 | 100 | 100 | 100 |
| Best practices | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |

Mobile performance scores were **100, 100 and 86**. Largest-contentful paint
ranged from approximately **1.4 to 4.1 seconds**, with a median of 1.4 seconds;
the baseline was 7.1 seconds. Final desktop largest-contentful paint was about
0.4 seconds. Layout shift was zero in all final runs. Mobile total blocking
time was approximately 0–10 ms in the three-run batch and 20 ms in the final
card-visibility verification.

These are localhost lab results using simulated mobile throttling. They do not
establish real-user Core Web Vitals, guarantee a live-site score, or certify
complete WCAG conformance. The remaining mobile timing variation is recorded
in the evidence rather than hidden by selecting only a favourable run.

- [Mobile Lighthouse report](audits/lighthouse-mobile.html)
- [Desktop Lighthouse report](audits/lighthouse-desktop.html)
- [Baseline and all three final runs](audits/lighthouse-summary.json)

The HTML reports contain the final verification after the WebKit card fix. It
also scored 100 in all categories on both devices, matching the batch medians.

## Corrections

- Expanded SEO and GEO in the Q&A, clarified enquiry-management wording and
  matched each service invitation to its subject. Generalised the photo/video
  answer for all audiences, improved the reason statement, removed the obsolete
  Q&A section number and added descriptive image alternatives.
- Replaced the gallery's invalid article/list-item roles with a native list.
  Matched accessible control names to their visible words, including pricing,
  audience cards, numbered milestones, preview controls and recording views.
- FAQ deep links now open the relevant answer before aligning the page.
- Fixed service panels moving on focus between pointer-down and pointer-up,
  which could discard the first click. Panels retain their current pose while
  someone operates their controls.
- Fixed WebKit showing mirrored text from inactive reverse faces. Pricing and
  audience cards explicitly hand visibility between faces halfway through the
  rotation; keyboard focus is preserved and reduced motion switches instantly.
- Stabilised the mobile opening composition before and after hydration, while
  preserving the reduced-motion layout and scroll effects.
- Replaced downloaded TTFs with local WOFF2 subsets, retaining original sources
  and licences. Prioritised the body font without preloading both display-font
  faces. See [font notes](../app/fonts/README.md).
- Deferred the database client until it is needed, without changing enquiry
  storage or submission behaviour. Optional profile requests fail gracefully.
- Corrected mobile orbit-image sizing and prioritised its first image. Deferred
  recording posters until their preview comes into view. Original image and
  recording files remain available.

## Browser and interaction coverage

Chromium **151.0.7922.34** and WebKit **27.2** passed the responsive matrix:
320×568, 390×844, 768×1024, 844×390, 1024×768, 1440×900 and 1920×1080.
WebKit is the engine used by Safari; these tests are not a claim that every
Safari device or every branded Chromium browser was tested.

Checks included:

- Seven direct header jumps, offsets, active highlighting, menu closure and
  horizontal overflow at every matrix size.
- Audience and pricing rotation, keyboard opening/closing, and package/currency
  handoff to Contact.
- All three scroll-led rails; all five recorded previews and their dialogs;
  pendulum, viewpoint, sample handoff, assistant, material approval and MVP demos.
- Exchange-rate refresh success and failure, using local response mocks.
- All enquiry examples, draft preservation, failed submission, successful retry,
  package/currency payload and reset. **No live enquiry records were written.**
- Q&A toggles and deep links, reduced motion, browser Back/Forward, six legacy
  redirects, 200% layout zoom, resizing and Escape navigation.
- Hero layout before and after JavaScript at 320px, 390px and 640px in both
  engines. The measured introduction bounds matched within two pixels.
- Full-page automated axe accessibility checks on mobile and desktop, plus
  checks after interactive and reduced-motion states: **zero violations** in
  the checked states. No uncaught page errors or failed local assets were found.
- Production build, TypeScript, ESLint for the app and experience components,
  and `git diff --check`.

Evidence:
[responsive matrix](audits/browser-matrix.json),
[interaction flows](audits/interaction-results.json),
[history and zoom](audits/history-zoom-results.json),
[hydration layout](audits/hydration-results.json),
[card-face visibility](audits/card-face-results.json),
[mobile accessibility](audits/axe-mobile.json),
[desktop accessibility](audits/axe-desktop.json).

## Environment limits

The built-in Browser tool was attempted but its bootstrap failed because its
runtime blocked a `node:process` import. Local Playwright browser automation was
used for visual inspection, screenshots and interactions instead.

Firefox 162.0.1 was installed, but could not start with its generated isolated
test profile. A separate explicit profile also failed with the same startup
error. **Firefox remains unverified.** Physical devices and the deployed HTTPS
site were not tested in this local session.

## Repeating Lighthouse

Use a production server, keep other browser workloads closed, and compare the
median of at least three runs. With Chrome installed:

```sh
pnpm build
pnpm start --port 3218
```

In another terminal:

```sh
npm exec --yes --package=lighthouse@13.9.1 -- lighthouse http://localhost:3218/ --chrome-flags="--headless" --output=html --output-path=/tmp/studio-mobile.html
npm exec --yes --package=lighthouse@13.9.1 -- lighthouse http://localhost:3218/ --preset=desktop --chrome-flags="--headless" --output=html --output-path=/tmp/studio-desktop.html
```

Repeat against the deployed HTTPS URL after publishing to check hosting,
caching, network latency and real deployment headers.
