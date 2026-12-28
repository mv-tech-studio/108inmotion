# Single-page navigation

The homepage renders every approved group once, in this order:

| Header | Start | Includes |
| --- | --- | --- |
| Home Page | `#top` | Hero and opening scene |
| Our Approach | `#approach` | Story listening (01) and growth journey (02) |
| User Stories | `#user-stories` | Possibilities (03) and audience reel (04) |
| Services | `#services` | WHAT WE BRING TOGETHER and the service chapters |
| Our reason | `#our-reason` | OUR REASON FOR MOVING |
| Pricing | `#pricing` | 07 / ROOM TO GROW |
| Contact | `#contact` | Enquiry form, example enquiries, then Q&A |

The standalone 05 / THE WORK BEHIND THE EXPERIENCE section is removed. Its
automation capability remains part of the Services content.

`lib/studio-routes.ts` defines the seven header entries and the old URL aliases.
`app/[section]/page.tsx` only redirects old routes into the homepage; it does not
render another copy of a section. The sitemap lists only the homepage.

`StudioLink` uses `jumpToStudioAnchor` for local links. It scrolls directly with
`behavior: "instant"`, accounts for the sticky header, updates browser history,
and moves keyboard focus without causing a second scroll. Global CSS no longer
enables smooth scrolling. Scene controls may still animate within their own reel.

`useActiveStudioSection` measures the complete `[data-studio-section]` groups
on scroll and resize. This keeps Our Approach active across both 01 and 02,
User Stories active across 03 and 04, and Contact active through the Q&A.
Desktop and mobile use the same state and `aria-current="location"`.
Initial hash links are realigned after hydration, while Back/Forward restores
the destination. Layout settling stops after user input or 1.5 seconds.

Pricing and Contact share one `PackageContact` instance so a chosen package
and pricing currency survive the jump into the form. Supabase submission storage
is unchanged.

Validation covers desktop and phone header jumps without intermediate scroll
positions, automatic highlighting within grouped sections, mobile menu closure,
Back/Forward, old URL redirects, deep-link offsets, mobile landscape motion,
reduced motion, package/currency handoff, and the form's success/error handling.
Form responses are simulated; these checks do not write live enquiries.
