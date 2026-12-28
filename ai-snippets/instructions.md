how can we create a zoom effect now, that goes in to the windows of the building as we scoll and then the next scene comes out of it


I’d make it feel like one camera move. The visitor scrolls toward a lit window in the finished building. Through the glass, they begin to see the next illustration. The window frame moves past the edges of the screen, and they’re inside the room. The gold beam from the courtyard becomes the first stroke the interior designer works with.

How the transition should play
Scroll progress	What the visitor sees
0–20%	Hold the finished building. One window warms to gold, giving the eye a place to look before the camera moves.
20–65%	Zoom toward that window. A faint interior is already visible through the glass, clipped to the shape of the opening.
65–85%	The window fills the frame. Its borders move offscreen as the interior takes over. Keep the gold beam in roughly the same place and direction across the transition.
85–100%	Inside the room, the beam traces a wall or floor edge. The interior design chapter begins.
The detail that sells it is seeing the room through the glass before you enter. If the window glows and the room only appears after a fade, it reads as two scenes. The glimpse through the window makes them feel like the same place.

How to build it with your existing SVG
Choose one prominent window. I’d use a wider courtyard-facing window on the front wing. Give it its own SVG group, with separate shapes for the frame, the glass opening, and the light.
Put the building and interior in one sticky viewport. Give the transition section about 240svh of scroll distance to start, with a 100svh sticky stage. Keep the building and interior illustrations as separate layers in that stage.
Use the window opening twice. First as a clipPath for the interior preview behind the glass. Then use the same shape to find the camera target. In the current building prototype, your window polygons already have projected vertices. Use the centre of the chosen opening in SVG coordinates.
Animate the camera and the handoff from the same scroll value. Apply an SVG transform that moves the window centre toward the focal point as it zooms. Bring in the full interior layer only near the end, as the frame leaves view. Keep both layers aligned around the gold beam during that overlap.
Continue the scene on reverse scroll. Derive each visual state from scroll progress. Scrolling up should take the visitor back out through the same window. For reduced motion, present the finished building and room in sequence with a short fade.
The camera math is small. Here’s the core that plugs into the existing 680 × 520 SVG:

const mix = (a, b, t) => a + (b - a) * t;

function drawCamera(progress, windowCenter, finalZoom) {
  const t = Math.max(0, Math.min(1, (progress - 0.20) / 0.65));
  const eased = t * t * (3 - 2 * t);
  const zoom = mix(1, finalZoom, eased);

  // Keep the target in the right-hand illustration area.
  const aimX = mix(windowCenter.x, 340, eased);
  const aimY = mix(windowCenter.y, 260, eased);

  buildingLayer.setAttribute(
    'transform',
    `translate(${aimX} ${aimY}) scale(${zoom}) ` +
    `translate(${-windowCenter.x} ${-windowCenter.y})`
  );
}

I’d use SVG + JavaScript for this version. Put the existing ground, plan, and building groups inside buildingLayer. Choose the final zoom from the size of the opening, then tune it visually until the frame clears the viewport. If the window’s strong isometric angle makes entry feel awkward, choose a broader opening and use a brief overlap into a front-facing interior view as the camera crosses it.

This is also where the homepage starts demonstrating code-driven storytelling. The visitor’s scroll changes the point of view and opens the next chapter. The transition itself shows what 108 In Motion can build.