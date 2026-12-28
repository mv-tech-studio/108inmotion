# Home: living signal

`components/experience/living-signal.tsx` renders the second home scene, after
the service orbit opens into the illuminated core. The original scroll reveal
remains in `hero-journey.tsx`.

After the scene appears, the SVG continues with:

- Slowly changing filament curves, anchored to the core.
- Two gently counter-rotating core orbits and a moving light source.
- Soft changes in the surrounding aura.
- Staggered light packets travelling from the core to each node, followed by
  an expanding ripple at the destination.

The copy and its layout do not animate with this layer. The existing SVG is
updated directly, without React updates per frame or an additional library.
Attribute updates are capped at 30 paints per second.

An IntersectionObserver checks that the scene is on screen. Its existing
`inert` state gates activity until the scroll reveal has made it readable.
Leaving the scene or hiding the tab cancels the animation frame. The global
Pause motion control freezes the elapsed time, so Resume continues the motion.
Reduced motion restores the original curves, lighting and orbit positions,
and hides travelling packets. Before JavaScript, the static artwork remains.

Validated at 390×844 and 1440×900 in Chromium and WebKit: changing paths, orbit
and packet positions; stable text bounds; pause/resume; idle offscreen state;
reduced motion; no horizontal overflow or uncaught page errors. Production
build, TypeScript and targeted ESLint passed.
