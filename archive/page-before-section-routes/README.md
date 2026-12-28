# Before dedicated section routes

`page.tsx.snapshot` preserves the homepage before removing “Out in the world” (the selected-work gallery) and section 06 (“A clear path, together,” the process section).

The retained sections now live in `components/experience/studio-sections.tsx` or their existing dedicated components. The homepage and the static section pages render the same components. `lib/studio-routes.ts` defines page destinations and resolves internal anchors on standalone pages.
