# Motion and interaction effects for 108 in motion

This catalogue records the motion direction for the site. The first implementation of sections 01–03 is now in place, using the combinations described below. The wider catalogue remains available for future refinements.

Our motion should express the studio's promise: emotion in the frontend, automation behind the scenes. Keep the existing obsidian, champagne, brass, and ivory palette. Large gestures should tell part of the story; smaller gestures should make the interface feel responsive.

## Where the current sections can go

The numbered sections below follow the labels on the page. Section 01 is “It begins with you,” after the hero. The rotating hero is a separate scene.

### 01 / It begins with you — a story taking shape

**Starting point:** “Before we build, we listen,” with three prompts about individuality, value, and real evidence. It has basic entrance reveals but little movement connecting the ideas.

**Direction:** A fine champagne thread draws itself beside the copy as the visitor scrolls. It passes through three stations: your perspective, the value people feel, and the work that proves it. Each station opens like a folded note; its icon draws into place. At the end, the strands form a small website outline, expressing how listening becomes an experience.

- Main effect: scroll-drawn SVG thread linking the three prompts.
- Supporting effect: staggered line reveals for the headline and folded-note reveals for the prompts.
- Interaction: a subtle light follows the pointer inside a prompt; keyboard focus gives the same emphasis.
- Transition: the thread continues visually toward the growth journey in section 02.
- Mobile: stack the three notes along a vertical thread. Reveal them in normal document flow.
- Keep the copy readable throughout. Use a purpose-made abstract line rather than animating entire paragraphs.

### 02 / Beautiful with a purpose — a horizontal milestone flow

**Starting point:** Five steps: get discovered, earn trust, receive enquiries, reach out and follow up, keep improving. The steps need a visual relationship that explains the business value.

**Direction:** Five milestones move horizontally through a single reading frame. As the next card slides in, the previous one fades away. Desktop scrolling advances the milestones with a matching illustration; numbered stations and arrow controls also navigate the sequence. These are conceptual demonstrations, with no invented customer counts or results.

- Main effect: a horizontal milestone transition with an outgoing fade and an incoming card. Section 01 retains its drawn thread.
- Supporting effect: layered depth and short icon animations at each milestone.
- Interaction: selecting a milestone focuses its explanation and illustration; all five steps remain available in the page.
- Transition: the final feedback loop becomes the search frame used in section 03.
- Mobile and short screens: a native swipeable milestone row with compact illustrations and numbered/arrow controls. Reduced motion uses instant selection and fully opaque cards.
- Show how the steps connect without implying that a website guarantees business growth.

### 03 / Be there when they ask — a question finding useful answers

**Starting point:** SEO and GEO descriptions alongside an illustrative query and three information sources. The static diagram can become a small working demonstration.

**Direction:** A question resolves into focus. Three source cards assemble around it: a service page, an original project story, and a clear contact route. Fine lines connect the relevant information, then the cards settle into a composed answer panel. The visitor can choose a profession to see a different example question.

- Main effect: source cards assembling into an illustrative answer panel, driven by scroll progress.
- Supporting effect: a restrained search sweep, keyword emphasis, and SVG connection lines.
- Interaction: profession buttons for teacher, interior designer, jeweller, and makeup studio; each changes the example question and supporting content.
- Transition: a framed example grows into the first website-story preview in section 04.
- Mobile: show the question, sources, and answer vertically; use taps to switch professions.
- Label the scene as an illustrative demonstration. Preserve the existing explanation that rankings and AI mentions cannot be guaranteed. Avoid fabricated ChatGPT citations or a simulated endorsement.

## Effects catalogue

“Light,” “moderate,” and “heavy” below describe relative implementation and rendering effort, not measured performance. The final combination needs testing on actual layouts and devices.

### Text and typography

| Effect | What it looks like | Good use here | Effort |
| --- | --- | --- | --- |
| Masked line reveal | Lines slide upward from behind an invisible edge. | Section 01 headline. | Light |
| Staggered word entrance | Words arrive in a short, controlled sequence. | A short introductory phrase. | Light |
| Scroll-linked text emphasis | Muted words become ivory or champagne as the reader progresses. | Emphasise the central promise in each section. | Light |
| Text scramble | Temporary symbols resolve into the intended text. | Already used in “Our reason for moving”; reserve for selected phrases. | Moderate |
| Blur-to-focus typography | A short title settles from soft focus into sharp type. | The question in section 03. | Moderate |
| Kinetic word substitution | One phrase changes through a small set of meaningful alternatives. | “Your perspective / your values / your story.” | Moderate |
| Variable-font movement | Weight or width changes gently as the text enters focus. | A short display word, if the selected font supports the axes. | Moderate |
| Drawn underline | A hand-like stroke appears beneath a key phrase. | “We listen” or “new possibilities.” | Light |
| Split headline choreography | Two lines move at different speeds before settling together. | Large section titles. | Moderate |
| Typing and caret | A short query appears character by character. | Optional query demo with an immediate readable final state. | Light |

### Scroll and scene transitions

| Effect | What it looks like | Good use here | Effort |
| --- | --- | --- | --- |
| SVG path drawing | A line grows along a designed route. | Story thread in 01; growth route in 02. | Moderate |
| Motion along a path | A light or marker follows a curved line. | Active milestone in 02. | Moderate |
| Layered parallax | Foreground and background move at different rates. | Add shallow depth behind a single illustration. | Moderate |
| Sticky narrative | Copy stays in place while supporting scenes change. | Optional desktop treatment for 03. | Moderate |
| Pinned scene progression | Scrolling advances through a scene before the page continues. | Already used in the hero and 04; use sparingly elsewhere. | Moderate |
| Zoom-through transition | A framed object expands into the following scene. | Answer frame in 03 becoming a story preview. | Moderate |
| Shared-element transition | One visual retains its identity while changing size and position. | Thread → route → search frame across sections. | Moderate |
| Centre-out aperture | A circle, ellipse, or custom opening expands to reveal content. | A brief section boundary reveal. | Moderate |
| Curtain or split reveal | Two surfaces separate to uncover the scene. | An alternative entrance for the story notes. | Moderate |
| Stacked panel release | Layered panels separate as the visitor advances. | Three source cards in 03. | Moderate |
| Horizontal scroll reel | Vertical scroll moves a row sideways. | Existing story and service reels; avoid repeating in 01–03. | Moderate |
| Curved perspective reel | Upright panels move through a shallow spatial arc. | Existing section 05 reference. | Moderate |
| Scroll-linked background shift | A subtle light or colour field changes with progress. | Connect 01–03 within the current palette. | Light |

### Cards, objects, and interactive details

| Effect | What it looks like | Good use here | Effort |
| --- | --- | --- | --- |
| Folded-note reveal | A panel opens with a shallow fold and soft shadow. | The three listening prompts in 01. | Moderate |
| Perspective tilt | A card inclines slightly toward the pointer. | Individual source cards or prompt notes. | Light |
| Pointer spotlight | A soft radial light follows movement within a surface. | Prompt backgrounds, away from reading text. | Light |
| Magnetic button | A button or its inner label shifts slightly toward the pointer. | Primary call to action; keep the hit area fixed. | Light |
| Border trace | A fine highlight travels along a card edge. | Active milestone or selected profession. | Moderate |
| Icon stroke animation | An SVG symbol draws itself in a short sequence. | Fingerprint, heart, search, and connection symbols. | Light |
| Morphing SVG | One compatible shape transforms into another. | Story strands becoming a page outline. | Moderate |
| Expanding detail panel | Selecting an item opens a larger explanation. | A growth milestone or discovery source. | Moderate |
| Spring response | An object settles with a soft, controlled overshoot. | Cards arriving in the answer scene. | Light |
| Drag with momentum | Objects continue briefly after a drag ends. | Existing reels; optional for a dedicated exploratory scene. | Moderate |
| Cursor label | A small label follows the pointer over a draggable region. | “Explore” or “Drag” on a reel; keep the normal cursor usable. | Light |
| Object inspection | A product rotates or zooms when selected. | A future jewellery concept, with real controls. | Moderate–heavy |

### Atmosphere and media

| Effect | What it looks like | Good use here | Effort |
| --- | --- | --- | --- |
| Ambient light drift | A broad, low-contrast glow moves slowly behind a scene. | Background depth across 01–03. | Light |
| Fine grain | A subtle texture softens a flat colour field. | Static grain across dark surfaces. | Light |
| Metallic light sweep | A narrow reflection crosses brass or champagne details. | Logo edges or active nodes, occasionally. | Light |
| Sparse particle field | A few points float through shallow depth. | An abstract supporting scene, away from body copy. | Moderate |
| Orbiting objects | Cards or symbols revolve around a centre. | Already established in the hero. | Moderate |
| Video inside a frame | A recording plays as part of a website or device presentation. | Existing section 04 recordings. | Moderate |
| Video parallax and slow zoom | Footage shifts or enlarges within its mask. | Future real footage with enough framing space. | Moderate |
| Scroll-scrubbed video | Scrolling seeks through a prepared clip. | A future short, specially encoded reveal; test seeking carefully. | Heavy |
| Image displacement | A shader bends an image during a transition. | A single art-directed image reveal. | Heavy |
| Liquid or ripple reveal | A surface appears to flow or react like water. | An optional artistic scene, kept separate from readable text. | Heavy |
| Depth-mapped image | Parts of a still image move to suggest volume. | A supplied image with a suitable depth map. | Heavy |
| WebGL object or shader scene | Real-time lighting, materials, or procedural forms. | A future centrepiece if simpler SVG/CSS motion cannot achieve it. | Heavy |

## Suggested first implementation

1. Refine section 01 first: story thread, folded notes, and drawn icons. Review the pacing before changing section 02.
2. Give section 02 a horizontal milestone flow with five distinct illustrations and a fading previous step.
3. Turn section 03 into an interactive question-and-sources demonstration with profession choices.
4. Add the shared visual transitions after the individual sections work well. Keep one dominant gesture per section.
5. Finish with quiet hover, focus, light, and typography details so the scenes feel related.

## Behaviour across devices

- Keep all essential text in HTML and available before animation starts.
- Respect the existing global pause control and reduced-motion preference. Reduced motion shows the final composition with normal navigation.
- Give hover interactions equivalent keyboard focus and touch behaviour. Avoid effects that require a pointer to understand the content.
- Reverse scroll-driven effects predictably when the visitor scrolls back. Entrance-only flourishes should not repeatedly interrupt reading.
- Use shorter movements and simpler scenes on small screens. Avoid adding three more long pinned sections.
- Prefer transform and opacity changes for moving surfaces; use SVG for paths and line work. Limit large animated blurs, filters, and simultaneous video playback.
- Suspend ambient effects outside the viewport and when the page is hidden. Preserve native scrolling and visible focus indicators.
- Check narrow phones, tablets, desktop, short landscape screens, reduced motion, and keyboard navigation before accepting each section.

## Current section 04 adjustment

The new 2026-12-16 at 3.56.19 PM recording appears as Above the city, an animation-studio reference. The older Design partnership process clip is saved but commented out. The gallery has five video cards: interiors, jewellery, coffee, legal services, and animation studios. Jewellery includes two recording views. Picture-based cards remain commented out.

## Implementation notes

- Section 01 now has a scroll-drawn champagne thread, folding paper notes, icon strokes, an opening headline, pointer/focus lighting, and expandable story details. The thread ends in a small website outline.
- Section 02 now uses a full-width illuminated roadmap: each story phase pairs its illustration and copy in one scene, connected by a continuous gold route. The active phase takes 60% of the viewport with a soft champagne-gold glow across the illustration and story; 20% at either side reveals the departing phase at a soft fade and the upcoming phase in a muted tone. The last phase reveals the goal of meaningful growth. Numbered route controls and arrows keep every phase accessible. On suitable desktop screens, vertical scrolling advances the horizontal sequence inside a sticky scene. Mobile and short screens use native horizontal swiping. The earlier pop-in version is saved at `archive/sections-01-03/growth-pop.tsx.snapshot`.
- Section 03 now has profession choices for teacher, interior designer, jeweller, and makeup studio. Each changes the query, service/project/contact source cards, and illustrative answer structure. Source cards assemble with scroll progress; the answer frame gently grows into place and leads to the story gallery. The transition uses framing and a connecting line, without adding another pinned zoom sequence.
- Sections 01 and 03 follow natural document scrolling; section 02 has the requested desktop horizontal scroll sequence. Global pause freezes scroll progress; reduced motion shows the complete composition. Core copy stays present without JavaScript.
- The added architect website → brief → portal hero example is commented out. Its component remains in `components/experience/connected-example.tsx`. The earlier abstract living-signal scene is restored.
- Previous section markup is saved at `archive/sections-01-03/page-sections.tsx.snapshot`.


## Section 05: user stories and service explorer

- The curved reel now uses all eight supplied portraits from `public/assets/user-stories/`. Each story links to a relevant service panel. It remains part of the Services navigation entry.
- Immediately after the reel, all seven services appear in a scroll-led sequence. On suitable desktop screens, each generous panel emerges from the right with perspective, settles for reading, and recedes as the next panel arrives. Fine gold frames create tunnel-like depth. Mobile and short screens now retain the right-side perspective entrance with a shorter movement, while taller panels follow natural scrolling. Global pause removes the transforms without changing desktop chapter spacing. Reduced motion shows the static vertical sequence. No service selection is required; the user-story and hero links jump directly to their service article.
- Each panel includes an outcome headline, explanation, three deliverables, and one focused demonstration: a three-chapter website, a draggable pendulum, a cutaway room with viewpoint control, a local sample enquiry workflow, prepared source-linked answers, an Oak/Slate approval record, or Sketch → Prototype → First release.
- Reveals play once and settle. Global pause and reduced motion apply. Demonstrations do not submit enquiries, save approvals remotely, or call a live AI service.
- Previous service-reel markup and data are saved in `archive/section-05-services/`. The superseded service accordion is saved as `service-accordion.tsx.snapshot`.

- Service demonstrations now include HTML-built scenes: layered story pages assembling into a website, a calibrated brass pendulum, a CSS 3D room with walls folding up and a large table beneath the window, an envelope passing through a workflow engine into a brief, documents feeding a cited answer, dimensional Oak/Slate material samples, and three layered product stages. Entrances play once and settle; sample controls remain usable on touch and keyboard. On mobile, the demonstration sits above the detailed explanation.

## Section 02 refinement: a winding milestone journey

- The existing section heading now sits inside the sticky horizontal experience so it remains visible throughout the desktop journey. Phone and short-screen layouts keep native horizontal navigation, with a compact sticky heading after the introduction scrolls past.
- The original 60% active / 20% previous / 20% upcoming composition remains. The previous step stays faded, the upcoming step stays muted, and the current milestone carries the gold glow.
- Alternating Bézier arcs connect raised numbered markers. A solid gold trail marks completed connections, a scroll-drawn route follows the current milestone, and a dotted line suggests what comes next.
- Each milestone has a distinct HTML/CSS landmark on a layered isometric plinth: a discovery beacon and radar, editorial pages with a trust seal, an emerging enquiry letter, a connected human handoff, and rising columns with a goal flag. The active object springs into place; the active text lifts into position. Gentle levitation and handoff particles run only while the scene is on screen. Global pause and reduced motion apply.
- The earlier component is saved under `archive/section-02-roadmap/`. No new animation library is required.

References used for the motion direction:
- [Flowing Timeline](https://www.framer.com/marketplace/components/flowing-timeline/): flowing paths, milestone markers, active glow, progress trails, and responsive navigation.
- [Codrops: Exploring 3D Image Rotations on Scroll](https://tympanus.net/codrops/2026/06/18/exploring-3d-image-rotations-on-scroll/): mapping a wave-like route to depth and rotation while keeping a readable midpoint.
- [Codrops: On-Scroll 3D Stack Motion Effect](https://tympanus.net/codrops/2024/03/06/on-scroll-3d-stack-motion-effect/): layered planes and restrained perspective as a source of depth.

## Section 07: metallic package editions

- Four brushed-metal finishes stay within the studio’s warm neutral and gold palette. Raised tier emblems, embossed type, fine machining lines, inset borders, and a travelling reflection give each card a dimensional surface.
- Desktop hover rotates the card onto its reverse. Explicit turn/return buttons support touch and keyboard, Escape returns to the front, and keyboard focus keeps the reverse stable while reading or choosing a package. The hidden face is inert and hidden from assistive technology.
- Global pause and reduced motion remove the animated turn and light sweep while preserving access to both faces. The package choice continues into the existing enquiry form.
- Approved INR estimates are configured numerically in `PACKAGE_ESTIMATES`: ₹10–20k, ₹20–40k, ₹40–60k, and ₹75–100k. The currency control above the cards updates every reverse without resetting its open state. International estimates use 2 × the INR base before conversion; the selector clearly distinguishes India from international pricing. Eight foreign currencies use Frankfurter reference rates, with a dated verified snapshot when a refresh is unavailable. The selected currency is included in the enquiry context. Hosting, continuing services, and external fees remain separately scoped.

- Currency reference source and browser integration: [Frankfurter JavaScript documentation](https://frankfurter.dev/javascript/). The checked-in fallback uses the INR reference feed dated 18 December 2026.

## Dedicated section routes

The homepage retains its continuous scrolling scenes. Header tabs now open focused section pages through Next.js client navigation. Both views render the same section components; local anchors retain native scrolling, and cross-section calls to action route to the page containing their destination. A shared root motion provider preserves the visitor’s pause preference between pages. Observers and entrance animations reset for each route, while page-specific dialogs and scenes attach only to their current section. “Out in the world” and the process timeline are removed; Questions and Packages are renumbered 06 and 07.
