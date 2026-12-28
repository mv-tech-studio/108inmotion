# Momentum loop in the redesigned homepage

## Current checkout

The redesigned website runs from **`Studio/my-studio`**, on branch **`108`**.
Its development URL is **`http://localhost:3008`**. The temporary
`my-studio-108` worktree and port 3010 preview have been removed; no separate
checkout is needed. The momentum-loop and footer changes are preserved in Git.

```bash
cd /Users/vusic/Orchestrum/Mvs/Studio/my-studio
git branch --show-current
npm run dev -- --port 3008
```

Stop an existing development server before starting another on the same port.

## Original component

The loop came from the earlier homepage at revision `6c0ce0c`.
`KineticMark()` is defined in that revision's `app/page.tsx` around line 61.
Its styles are in `app/globals.css`: `.kinetic-art`, `.orbit-stage`,
`.orbit-assembly`, `.orbit-ring`, `.ring-one` through `.ring-four`,
`.orbit-center`, and the `orbit-turn` keyframes.

```bash
git show 6c0ce0c:app/page.tsx
git show 6c0ce0c:app/globals.css
```

The redesigned branch also retains an unused `KineticMark()` export in
`components/experience/studio-interactive.tsx`.

## Current integration

The four-ring geometry, satellites and 108 centre are isolated in
[`MomentumLoop`](../components/experience/momentum-loop.tsx). Compact mode is
mounted in [`ServiceOrbit`](../components/experience/service-orbit.tsx), retaining
all seven service cards, links, card controls and the scroll transition.

The updated [footer](../components/experience/studio-footer.tsx) uses the full
momentum-loop illustration alongside a contact invitation, seven section links,
email contact and back-to-top navigation. Review it at
`http://localhost:3008/#footer`.

Styles use the `momentum-` prefix in `app/globals.css` and the current site's
palette. The original ring arrangement and 22-second rotation are retained.
The loop pauses with card controls, focus/hover, and the outgoing scene's inert
state. Still mode and reduced motion use a fixed, composed pose.

## Verification

Chromium and WebKit passed 16 combinations of light/dark palettes and
1440/768/390/320px widths for the hero, and a matching matrix for the footer.
Checks cover animation, all service/section links, no horizontal overflow,
contact/back-to-top links, still mode and reduced motion. Footer accessibility
checks reported zero automated WCAG A/AA violations in both light and dark mode.
Changed-source ESLint, TypeScript and a production Webpack build passed.
No database settings were published.
