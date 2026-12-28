# Studio appearance and logo refinement

The opening journey has animated and still compositions. “View still version”
settles the signal artwork, removes the pinned transition and pauses motion.
“Play animated version” restores it. Switching preserves the current home scene;
reduced-motion preferences select the still version automatically.

The living atlas keeps the metallic core and flowing threads, adds an instrument
ring, and lets visitors explore Story, Systems and Possibility. Its copy and node
emphasis follow the selected channel. Animation runs only while the scene is
visible, active and the tab is visible, with a 30fps painting limit.

Desktop navigation uses 14–15px text. The full-screen mobile index uses smaller
24–34px editorial labels, numbered destinations and large tap targets. A native
modal with explicit keyboard cycling traps focus, restores scroll and focus on
close, and closes before direct section jumps. Tablet and landscape layouts are
included. Colours use the existing theme palette.

## Logo masters

`studio-wordmark.tsx` and `wordmark-paths.ts` share the outlined 108 artwork between
the header and compact footer wordmarks. The hero emblem and full footer
illustration now use the original four-ring momentum loop. Numerals are outlined from the
project's bundled Geist font at weight 600. The custom curved spark carries the
motion, leaving the numerals fixed. Still mode and reduced-motion settings stop
its rotation. SVG exports have no font, script or external resource dependencies.

- `public/brand/108-mark-dark.svg` and `108-mark-light.svg`: standalone mark.
- `public/brand/108-wordmark-dark.svg` and `108-wordmark-light.svg`: still lockups.
- `public/brand/108-wordmark-motion-dark.svg` and `108-wordmark-motion-light.svg`:
  animated lockups with a 24-second spark rotation and reduced-motion support.
- `public/brand/108-spark.svg`: standalone symbol.
- `docs/brand/wordmark-preview.html`: live local comparison of all four lockups.
- `docs/brand/wordmark-preview.png`: static comparison image.

Verification covers Chromium and WebKit, dark and light palettes, four mobile/
tablet/landscape sizes, direct navigation, focus cycling/Escape, static/animated
scene switching, channel interactions, reduced motion and the exported logo
masters. Feature lint, TypeScript and the production build passed. Source SVG
coordinates are rounded to avoid server/client floating-point hydration drift.
No themes, events or prices were published. Production deployment is pending.
