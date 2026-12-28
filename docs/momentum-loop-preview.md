# Momentum loop in the redesigned homepage

## Which site is running?

| URL | Checkout | Branch | Version |
| --- | --- | --- | --- |
| `http://localhost:3008` | `Studio/my-studio` | `main` | Earlier website |
| `http://localhost:3010` | `Studio/my-studio-108` | `108` | Redesigned site with momentum loop and updated footer |

The second checkout is a Git worktree of the same repository. The original main
checkout and its running server were left unchanged. The momentum-loop
integration and updated footer are maintained on branch `108` in `my-studio-108`.

## Original component

On branch `main`, `KineticMark()` is defined in `app/page.tsx` (starting around
line 61). Its styles are in `app/globals.css`: `.kinetic-art`, `.orbit-stage`,
`.orbit-assembly`, `.orbit-ring`, `.ring-one` through `.ring-four`,
`.orbit-center`, and the `orbit-turn` keyframes. Inspect it from any checkout:

```bash
git show main:app/page.tsx
git show main:app/globals.css
```

The redesigned branch also retained an unused `KineticMark()` export in
`components/experience/studio-interactive.tsx`.

## Current integration

The four-ring geometry, satellites and 108 centre are isolated in
[`MomentumLoop`](../components/experience/momentum-loop.tsx). Compact mode is
mounted in [`ServiceOrbit`](../components/experience/service-orbit.tsx), replacing
the central metallic medallion while retaining all seven service cards, links,
card controls and the scroll transition. The compact wordmark remains in the header and footer. The updated footer also
uses the full momentum-loop illustration alongside a contact invitation, all
seven section links, email contact and back-to-top navigation.

Styles use the `momentum-` prefix in `app/globals.css` and the current site's
palette. The original ring arrangement and 22-second rotation are retained.
The loop pauses with card controls, focus/hover, and the outgoing scene's inert
state. Still mode and reduced motion use a fixed, composed pose.

The worktree currently reuses local dependencies and environment settings through
ignored symlinks. Its development preview runs with:

```bash
npm run dev -- --webpack --port 3010
```

## Verification

Chromium and WebKit passed 16 combinations of light/dark palettes and
1440/768/390/320px widths. Checks cover animation, four rings, all seven service
links, no horizontal overflow, still mode and reduced motion. Changed-source
ESLint, TypeScript and a production Webpack build passed. The footer additionally passes the same 16-case browser matrix, including
contact/back-to-top links and reduced motion. Footer accessibility checks report
zero automated WCAG A/AA violations in both light and dark mode. No database settings were published
and neither branch was pushed.

Open `http://localhost:3010/#footer` to review the updated footer directly.
