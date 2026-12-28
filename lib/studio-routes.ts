/** The seven destinations in the single-page studio navigation. */
export const STUDIO_NAV = [
  { id: "top", href: "#top", label: "Home Page", shortLabel: "Home Page", number: "00" },
  { id: "approach", href: "#approach", label: "Our Approach", shortLabel: "Our Approach", number: "01" },
  { id: "user-stories", href: "#user-stories", label: "User Stories", shortLabel: "User Stories", number: "02" },
  { id: "services", href: "#services", label: "Services", shortLabel: "Services", number: "03" },
  { id: "our-reason", href: "#our-reason", label: "Our reason", shortLabel: "Our reason", number: "04" },
  { id: "pricing", href: "#pricing", label: "Pricing", shortLabel: "Pricing", number: "05" },
  { id: "contact", href: "#contact", label: "Contact", shortLabel: "Contact", number: "06" },
] as const;
export type StudioSectionId = (typeof STUDIO_NAV)[number]["id"];

/** Published page URLs remain usable, but no longer render separate pages. */
export const LEGACY_STUDIO_ROUTES: Record<string, string> = {
  "our-story": "#approach",
  approach: "#approach",
  possibilities: "#user-stories",
  "user-stories": "#user-stories",
  services: "#services",
  automation: "#service-automation",
  "our-reason": "#our-reason",
  questions: "#questions",
  packages: "#pricing",
  pricing: "#pricing",
  contact: "#contact",
};

export function studioHref(href: string): string {
  if (href === "/") return "#top";
  if (href === "#packages") return "#pricing";
  if (href === "#automation") return "#service-automation";
  if (href.startsWith("/") && !href.startsWith("//")) {
    const [path, hash] = href.slice(1).split("#");
    const destination = LEGACY_STUDIO_ROUTES[path];
    if (destination) return hash ? studioHref(`#${hash}`) : destination;
  }
  return href;
}
