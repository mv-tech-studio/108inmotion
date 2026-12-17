# Saved section 04 — building → window → room

Saved on 2026-12-16 before the website-story showcase redesign.

- `spatial-journey.tsx.snapshot` preserves the exact last rendered component, including the 25% smaller desktop building.
- The original working module remains at `components/experience/spatial-journey.tsx`.
- Its artwork and renderer remain at `components/experience/architect-svg.ts` and `components/experience/scene-renderers.js`.
- All `.spatial-*` styles remain in `app/globals.css`.
- The original HTML references remain in `ai-snippets/`.

To restore it, import `SpatialJourney` from `@/components/experience/spatial-journey` in `app/page.tsx` and replace `<StoryShowcase />` with `<SpatialJourney />`. The saved module has not been deleted or moved, so its imports continue to work.
