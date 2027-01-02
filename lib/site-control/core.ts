/** Version 1 public contract. Keep this file identical in the admin and site adapters. */
export const COLOR_KEYS = [
  "background",
  "backgroundAlt",
  "surface",
  "surfaceRaised",
  "text",
  "muted",
  "accent",
  "accentSoft",
  "border",
  "onAccent",
] as const;
export type ColorKey = (typeof COLOR_KEYS)[number];
export type Palette = Record<ColorKey, string>;
export type SiteTheme = {
  id: string;
  name: string;
  mode: "dark" | "light";
  colors: Palette;
};
export type PriceRange = { min: number; max: number };
export type Prices = Record<string, PriceRange>;
export const EVENT_EFFECTS = [
  { id: "none", label: "No decoration", description: "Keep the page clear." },
  {
    id: "snow",
    label: "Christmas · gentle snowfall",
    description: "Soft snow drifting down the page.",
  },
  {
    id: "confetti",
    label: "New Year · confetti",
    description: "A quiet shower of celebratory confetti.",
  },
  {
    id: "diyas",
    label: "Diwali · glowing diyas",
    description: "Warm oil lamps, gently flickering flames and rising light.",
  },
  {
    id: "colours",
    label: "Holi · clouds of colour",
    description: "Pink, turquoise, saffron and violet colour clouds.",
  },
  {
    id: "harvest",
    label: "Baisakhi · golden harvest",
    description: "Swaying wheat ears and floating golden grains.",
  },
  {
    id: "embers",
    label: "Lohri · warm embers",
    description: "Small amber lights rising like bonfire embers.",
  },
  {
    id: "kites",
    label: "Sankranti · drifting kites",
    description: "Colourful paper kites and trailing strings.",
  },
  {
    id: "petals",
    label: "Onam · flower petals",
    description: "Marigold and rose petals drifting softly.",
  },
  {
    id: "garlands",
    label: "Navratri · marigold garlands",
    description: "Warm hanging flowers and falling marigold petals.",
  },
  {
    id: "ribbons",
    label: "Raksha Bandhan · festive ribbons",
    description: "Softly curling saffron and rose ribbons.",
  },
  {
    id: "lanterns",
    label: "Gurpurab · floating lights",
    description: "Gentle golden lanterns rising at the edges.",
  },
  {
    id: "tricolour",
    label: "National days · tricolour ribbons",
    description: "Saffron, ivory and green ribbons.",
  },
  {
    id: "sparkles",
    label: "Celebration · soft sparkles",
    description: "A restrained drift of starlight.",
  },
] as const;
export type EventEffect = (typeof EVENT_EFFECTS)[number]["id"];
export type EventDraft = {
  id: string;
  title: string;
  kind: "festival" | "sale" | "custom";
  startDate: string;
  endDate: string;
  timeZone: string;
  annual: boolean;
  remindDays: number;
  themeId: string | null;
  decoration: EventEffect;
  banner: {
    title: string;
    description: string;
    linkLabel: string;
    href: string;
  };
  discounts: Record<string, number>;
  autoEnd: boolean;
};
export type Campaign = EventDraft & {
  theme: SiteTheme | null;
  activatedAt: string;
  occurrenceStart: string;
  occurrenceEnd: string;
};
export type ContactEntry = { label: string; value: string };
export type WebsiteContact = { emails: ContactEntry[]; phones: ContactEntry[] };
export const STUDIO_CONTACT: WebsiteContact = {
  emails: [{ label: "General enquiries", value: "hello@mvsingh.in" }],
  phones: [],
};
export function defaultContactForSite(site: string): WebsiteContact {
  return site === "studio"
    ? structuredClone(STUDIO_CONTACT)
    : { emails: [], phones: [] };
}
export function emailHref(value: string) {
  return `mailto:${encodeURIComponent(value).replace(/%40/gi, "@")}`;
}
export function phoneHref(value: string) {
  return `tel:${value.replace(/[^+0-9]/g, "")}`;
}
export function validWebsiteContact(value: unknown): value is WebsiteContact {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const contact = value as Record<string, unknown>;
  if (Object.keys(contact).some((key) => key !== "emails" && key !== "phones"))
    return false;
  return (["emails", "phones"] as const).every((kind) => {
    const entries = contact[kind];
    if (!Array.isArray(entries) || entries.length > 5) return false;
    const seen = new Set<string>();
    return entries.every((entry) => {
      if (
        !entry ||
        typeof entry !== "object" ||
        Array.isArray(entry) ||
        Object.keys(entry).some((key) => key !== "label" && key !== "value") ||
        typeof entry.label !== "string" ||
        entry.label.length > 60 ||
        /[\u0000-\u001f\u007f]/.test(entry.label) ||
        typeof entry.value !== "string" ||
        entry.value !== entry.value.trim()
      )
        return false;
      const text = entry.value;
      const valid =
        kind === "emails"
          ? text.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)
          : text.length <= 40 &&
            /^\+?[0-9][0-9 ()-]*[0-9]$/.test(text) &&
            text.replace(/\D/g, "").length >= 7 &&
            text.replace(/\D/g, "").length <= 15;
      const key = kind === "emails" ? text.toLowerCase() : phoneHref(text);
      if (!valid || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  });
}
export function contactForSite(
  config: { contact?: WebsiteContact },
  site = "studio",
): WebsiteContact {
  return config.contact ?? defaultContactForSite(site);
}
export type Publication = {
  schemaVersion: 1;
  theme: SiteTheme | null;
  prices: Prices;
  contact?: WebsiteContact;
  campaign: Campaign | null;
};
export type WorkspaceDraft = {
  schemaVersion: 1;
  themes: SiteTheme[];
  events: EventDraft[];
  prices: Prices;
  contact?: WebsiteContact;
};
export type Workspace = {
  site_key: string;
  name: string;
  origin: string;
  owner_id: string;
  draft: WorkspaceDraft;
  draft_revision: number;
  updated_at: string;
};
export type PublishedRow = {
  site_key: string;
  revision: number;
  config: Publication;
  updated_at: string;
  updated_by?: string;
};
export type Occurrence = { start: string; end: string; key: string };
export const EMPTY_PUBLICATION: Publication = {
  schemaVersion: 1,
  theme: null,
  prices: {},
  campaign: null,
};
export const STUDIO_PRICES: Prices = {
  Silver: { min: 10000, max: 20000 },
  Gold: { min: 20000, max: 40000 },
  Diamond: { min: 40000, max: 60000 },
  Platinum: { min: 75000, max: 100000 },
};
export const PRESETS: SiteTheme[] = [
  {
    id: "original",
    name: "Original appearance",
    mode: "dark",
    colors: {
      background: "#0b0e0d",
      backgroundAlt: "#111513",
      surface: "#171d19",
      surfaceRaised: "#202923",
      text: "#f3eee4",
      muted: "#b1b7ae",
      accent: "#cfb183",
      accentSoft: "#efdbb8",
      border: "#3e4941",
      onAccent: "#152018",
    },
  },
  {
    id: "ocean",
    name: "Midnight ocean",
    mode: "dark",
    colors: {
      background: "#081119",
      backgroundAlt: "#0e1b28",
      surface: "#142538",
      surfaceRaised: "#1b3247",
      text: "#edf6ff",
      muted: "#afc4d6",
      accent: "#79caff",
      accentSoft: "#c8eaff",
      border: "#36546d",
      onAccent: "#071722",
    },
  },
  {
    id: "evergreen",
    name: "Evergreen",
    mode: "dark",
    colors: {
      background: "#08140f",
      backgroundAlt: "#102219",
      surface: "#163024",
      surfaceRaised: "#203e30",
      text: "#f0f8ee",
      muted: "#b0ccba",
      accent: "#98d6ac",
      accentSoft: "#d3efd8",
      border: "#3a5d47",
      onAccent: "#102218",
    },
  },
  {
    id: "cranberry",
    name: "Cranberry celebration",
    mode: "dark",
    colors: {
      background: "#1b0c12",
      backgroundAlt: "#2b1420",
      surface: "#381e2c",
      surfaceRaised: "#4b2a39",
      text: "#fff1ec",
      muted: "#d1b5be",
      accent: "#efb7a6",
      accentSoft: "#ffe1c4",
      border: "#6d4454",
      onAccent: "#281019",
    },
  },
  {
    id: "winter",
    name: "Winter silver",
    mode: "dark",
    colors: {
      background: "#0c131a",
      backgroundAlt: "#151f2c",
      surface: "#1e2b3a",
      surfaceRaised: "#2b3b4d",
      text: "#f1f6fc",
      muted: "#b7c8dc",
      accent: "#c6dcf5",
      accentSoft: "#f5e7ca",
      border: "#4a5f78",
      onAccent: "#142133",
    },
  },
  {
    id: "daylight",
    name: "Warm daylight",
    mode: "light",
    colors: {
      background: "#f6f2e9",
      backgroundAlt: "#ece7dc",
      surface: "#fffdf8",
      surfaceRaised: "#e5ded0",
      text: "#18251f",
      muted: "#536057",
      accent: "#75522b",
      accentSoft: "#805833",
      border: "#b4ac9b",
      onAccent: "#fffdf5",
    },
  },
];
PRESETS.push(
  {
    id: "festival-lights",
    name: "Festival of lights",
    mode: "dark",
    colors: {
      background: "#171008",
      backgroundAlt: "#261b0e",
      surface: "#332415",
      surfaceRaised: "#44301a",
      text: "#fff5e7",
      muted: "#d2bf9e",
      accent: "#e7b861",
      accentSoft: "#fde1a3",
      border: "#624d2e",
      onAccent: "#24170b",
    },
  },
  {
    id: "spring-colour",
    name: "Spring colour",
    mode: "dark",
    colors: {
      background: "#150e1d",
      backgroundAlt: "#21172f",
      surface: "#2e203d",
      surfaceRaised: "#3d2d51",
      text: "#fff1fb",
      muted: "#d0bddb",
      accent: "#efb0dc",
      accentSoft: "#c2e8f0",
      border: "#644c7a",
      onAccent: "#25152e",
    },
  },
  {
    id: "harvest-gold",
    name: "Harvest gold",
    mode: "dark",
    colors: {
      background: "#10150c",
      backgroundAlt: "#1c2613",
      surface: "#29371c",
      surfaceRaised: "#35472a",
      text: "#f5f6e5",
      muted: "#c6d3ab",
      accent: "#f0cd76",
      accentSoft: "#ffebb7",
      border: "#5d6d3c",
      onAccent: "#25250d",
    },
  },
);
export const isDate = (s: unknown): s is string =>
  typeof s === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(s) &&
  Number.isFinite(Date.parse(`${s}T00:00:00Z`)) &&
  new Date(`${s}T00:00:00Z`).toISOString().slice(0, 10) === s;
export function safeHref(s: unknown): s is string {
  if (typeof s !== "string" || s.length > 500 || /[\u0000-\u0020\\]/.test(s))
    return false;
  if (!s) return true;
  if (s.startsWith("#") || (s.startsWith("/") && !s.startsWith("//")))
    return true;
  try {
    return ["https:", "mailto:"].includes(new URL(s).protocol);
  } catch {
    return false;
  }
}
export function localDate(now: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}
export function dayDistance(from: string, to: string) {
  return Math.round(
    (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) /
      86400000,
  );
}
function occurrenceFor(event: EventDraft, year: number): Occurrence | null {
  const start = event.annual
    ? `${year}${event.startDate.slice(4)}`
    : event.startDate;
  const yearSpan =
    Number(event.endDate.slice(0, 4)) - Number(event.startDate.slice(0, 4));
  const end = event.annual
    ? `${year + yearSpan}${event.endDate.slice(4)}`
    : event.endDate;
  return isDate(start) && isDate(end)
    ? { start, end, key: `${event.id}:${start}` }
    : null;
}
export function eventOccurrence(
  event: EventDraft,
  now = new Date(),
): Occurrence {
  const today = localDate(now, event.timeZone);
  if (!event.annual)
    return {
      start: event.startDate,
      end: event.endDate,
      key: `${event.id}:${event.startDate}`,
    };
  const year = Number(today.slice(0, 4));
  for (let y = year - 1; y <= year + 8; y++) {
    const occurrence = occurrenceFor(event, y);
    if (occurrence && occurrence.end >= today) return occurrence;
  }
  throw new Error("No valid occurrence is available for these dates.");
}
export function eventReminder(event: EventDraft, now = new Date()) {
  const occurrence = eventOccurrence(event, now);
  const today = localDate(now, event.timeZone);
  const days = dayDistance(today, occurrence.start);
  return {
    ...occurrence,
    days,
    due: today <= occurrence.end && days <= event.remindDays,
    happening: today >= occurrence.start && today <= occurrence.end,
  };
}
export function effectivePublication(
  publication: Publication,
  now = new Date(),
): Publication {
  // Backward-compatible date argument. Events now ALWAYS require manual stop.
  void now;
  return publication;
}
export function effectiveTheme(publication: Publication, now = new Date()) {
  const p = effectivePublication(publication, now);
  return p.campaign?.theme ?? p.theme;
}
export function salePrice(base: PriceRange, percent = 0): PriceRange {
  if (!Number.isFinite(percent) || percent < 0 || percent > 90)
    throw new Error("A discount must be between 0 and 90 percent.");
  return {
    min: Math.round(base.min * (1 - percent / 100)),
    max: Math.round(base.max * (1 - percent / 100)),
  };
}
export function contrast(a: string, b: string) {
  const luminance = (hex: string) => {
    const c = hex
      .match(/[a-f\d]{2}/gi)!
      .map((x) => parseInt(x, 16) / 255)
      .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
function object(x: unknown): x is Record<string, unknown> {
  return !!x && typeof x === "object" && !Array.isArray(x);
}
export function validTheme(x: unknown): x is SiteTheme {
  if (
    !object(x) ||
    typeof x.id !== "string" ||
    !/^[a-zA-Z0-9_-]{1,80}$/.test(x.id) ||
    typeof x.name !== "string" ||
    !x.name.trim() ||
    x.name.length > 100 ||
    !["dark", "light"].includes(String(x.mode)) ||
    !object(x.colors)
  )
    return false;
  const colors = x.colors;
  return COLOR_KEYS.every(
    (k) =>
      typeof colors[k] === "string" &&
      /^#[a-f\d]{6}$/i.test(colors[k] as string),
  );
}
export function validPrices(x: unknown): x is Prices {
  return (
    object(x) &&
    Object.keys(x).length <= 20 &&
    Object.entries(x).every(
      ([key, value]) =>
        /^[a-zA-Z0-9_-]{1,60}$/.test(key) &&
        object(value) &&
        typeof value.min === "number" &&
        typeof value.max === "number" &&
        Number.isFinite(value.min) &&
        Number.isFinite(value.max) &&
        value.min >= 0 &&
        value.max >= value.min &&
        value.max <= 1e9,
    )
  );
}
export function validEvent(x: unknown): x is EventDraft {
  if (
    !object(x) ||
    typeof x.id !== "string" ||
    !/^[a-zA-Z0-9_-]{1,80}$/.test(x.id) ||
    typeof x.title !== "string" ||
    !x.title.trim() ||
    x.title.length > 100 ||
    !["festival", "sale", "custom"].includes(String(x.kind)) ||
    !isDate(x.startDate) ||
    !isDate(x.endDate) ||
    x.endDate < x.startDate ||
    dayDistance(x.startDate, x.endDate) > 366 ||
    typeof x.timeZone !== "string" ||
    typeof x.annual !== "boolean" ||
    typeof x.autoEnd !== "boolean" ||
    !Number.isInteger(x.remindDays) ||
    Number(x.remindDays) < 0 ||
    Number(x.remindDays) > 90 ||
    (x.themeId !== null && typeof x.themeId !== "string") ||
    !EVENT_EFFECTS.some((effect) => effect.id === x.decoration) ||
    !object(x.banner) ||
    !object(x.discounts)
  )
    return false;
  try {
    localDate(new Date(), x.timeZone);
  } catch {
    return false;
  }
  const banner = x.banner;
  return (
    typeof banner.title === "string" &&
    banner.title.length <= 120 &&
    typeof banner.description === "string" &&
    banner.description.length <= 300 &&
    typeof banner.linkLabel === "string" &&
    banner.linkLabel.length <= 60 &&
    safeHref(banner.href) &&
    Object.keys(x.discounts).length <= 20 &&
    Object.entries(x.discounts).every(
      ([k, v]) =>
        /^[a-zA-Z0-9_-]{1,60}$/.test(k) &&
        typeof v === "number" &&
        Number.isFinite(v) &&
        v >= 0 &&
        v <= 90,
    )
  );
}
export function validateDraft(x: unknown): string[] {
  const issues: string[] = [];
  if (
    !object(x) ||
    x.schemaVersion !== 1 ||
    !Array.isArray(x.themes) ||
    !x.themes.length ||
    x.themes.length > 30 ||
    !x.themes.every(validTheme) ||
    !Array.isArray(x.events) ||
    x.events.length > 100 ||
    !x.events.every(validEvent) ||
    !validPrices(x.prices)
  )
    return [
      "Check theme colours, event dates, links, discounts and price ranges.",
    ];
  if (
    new Set(x.themes.map((t) => t.id)).size !== x.themes.length ||
    new Set(x.events.map((e) => e.id)).size !== x.events.length
  )
    issues.push("Theme and event identifiers must be unique.");
  for (const theme of x.themes as SiteTheme[]) {
    const surfaces = [
      "background",
      "backgroundAlt",
      "surface",
      "surfaceRaised",
    ] as const;
    const inks = ["text", "muted", "accent", "accentSoft"] as const;
    if (
      inks.some((ink) =>
        surfaces.some(
          (surface) => contrast(theme.colors[ink], theme.colors[surface]) < 4.5,
        ),
      ) ||
      contrast(theme.colors.accent, theme.colors.onAccent) < 4.5
    )
      issues.push(
        `${theme.name}: increase text/background or button contrast to at least 4.5:1.`,
      );
  }
  if ((x.events as EventDraft[]).some((event) => event.autoEnd))
    issues.push(
      "Events stay active until you stop them manually. Turn off automatic ending before saving.",
    );
  if (x.contact !== undefined && !validWebsiteContact(x.contact))
    issues.push(
      "Contact: use up to five distinct email addresses and phone numbers, with valid values and labels up to 60 characters.",
    );
  const prices = x.prices as Prices;
  for (const event of x.events as EventDraft[]) {
    if (event.themeId && !x.themes.some((t) => t.id === event.themeId))
      issues.push(`${event.title}: select an existing theme.`);
    if (Object.keys(event.discounts).some((key) => !(key in prices)))
      issues.push(`${event.title}: choose an existing pricing package.`);
  }
  return issues;
}
export function parsePublication(x: unknown): Publication | null {
  if (
    !object(x) ||
    x.schemaVersion !== 1 ||
    (x.theme !== null && !validTheme(x.theme)) ||
    (x.contact !== undefined && !validWebsiteContact(x.contact)) ||
    !validPrices(x.prices)
  )
    return null;
  if (x.campaign !== null) {
    const c = x.campaign as unknown as Record<string, unknown>;
    if (!validEvent(c) || !object(x.campaign)) return null;
    const extra = x.campaign as unknown as Record<string, unknown>;
    if (
      (extra.theme !== null && !validTheme(extra.theme)) ||
      !isDate(extra.occurrenceStart) ||
      !isDate(extra.occurrenceEnd) ||
      String(extra.occurrenceEnd) < String(extra.occurrenceStart) ||
      typeof extra.activatedAt !== "string" ||
      !Number.isFinite(Date.parse(extra.activatedAt as string))
    )
      return null;
  }
  return x as Publication;
}
export const FESTIVAL_DATE_SOURCE =
  "https://www.drikpanchang.com/calendars/hindu/hinducalendar.html?lang=en&year=2027";
export const FESTIVAL_LIBRARY = [
  {
    id: "holi-2027",
    title: "Holi",
    date: "2027-03-22",
    themeId: "spring-colour",
    decoration: "colours",
    note: "New Delhi calendar; regional observances can differ. Confirm your preferred date.",
  },
  {
    id: "baisakhi-2027",
    title: "Baisakhi",
    date: "2027-04-14",
    themeId: "harvest-gold",
    decoration: "harvest",
    note: "Vaisakhi / harvest festival. The solar-calendar date is checked per year.",
  },
  {
    id: "raksha-bandhan-2027",
    title: "Raksha Bandhan",
    date: "2027-08-17",
    themeId: "cranberry",
    decoration: "ribbons",
    note: "Confirm your regional celebration date before activation.",
  },
  {
    id: "ganesh-chaturthi-2027",
    title: "Ganesh Chaturthi",
    date: "2027-09-04",
    themeId: "festival-lights",
    decoration: "petals",
    note: "A one-day starter; extend the end date for your celebration.",
  },
  {
    id: "onam-2027",
    title: "Onam",
    date: "2027-09-12",
    themeId: "harvest-gold",
    decoration: "petals",
    note: "Thiruvonam starter with soft floral decoration.",
  },
  {
    id: "navratri-2027",
    title: "Navratri",
    date: "2027-09-30",
    endDate: "2027-10-08",
    themeId: "cranberry",
    decoration: "garlands",
    note: "Sharad Navratri; editable dates for your regional observance.",
  },
  {
    id: "dussehra-2027",
    title: "Dussehra",
    date: "2027-10-09",
    themeId: "festival-lights",
    decoration: "sparkles",
    note: "Vijayadashami starter. Verify the local date before use.",
  },
  {
    id: "diwali-2027",
    title: "Diwali",
    date: "2027-10-29",
    themeId: "festival-lights",
    decoration: "diyas",
    note: "Diwali / Bandi Chhor Divas. Extend the dates for a multi-day campaign.",
  },
  {
    id: "gurpurab-2027",
    title: "Guru Nanak Gurpurab",
    date: "2027-11-14",
    themeId: "festival-lights",
    decoration: "lanterns",
    note: "Guru Nanak Jayanti; gentle lights without sacred imagery.",
  },
] as const;

export function initialDraft(
  site: string,
  year = new Date().getFullYear(),
): WorkspaceDraft {
  const event = (
    id: string,
    title: string,
    start: string,
    themeId: string,
    decoration: EventEffect,
    annual = true,
    end = start,
  ): EventDraft => ({
    id,
    title,
    kind: "festival",
    startDate: annual ? `${year}-${start}` : start,
    endDate: annual ? `${year}-${end}` : end,
    timeZone: "Asia/Kolkata",
    annual,
    remindDays: 14,
    themeId,
    decoration,
    banner: { title: "", description: "", linkLabel: "", href: "" },
    discounts: {},
    autoEnd: false,
  });
  return {
    schemaVersion: 1,
    themes: structuredClone(PRESETS),
    contact: defaultContactForSite(site),
    prices: site === "studio" ? structuredClone(STUDIO_PRICES) : {},
    events: [
      event("christmas", "Christmas", "12-25", "evergreen", "snow"),
      event("new-year", "New Year", "01-01", "winter", "confetti"),
      event("republic-day", "Republic Day", "01-26", "original", "tricolour"),
      event(
        "independence-day",
        "Independence Day",
        "08-15",
        "original",
        "tricolour",
      ),
      ...FESTIVAL_LIBRARY.map((f) =>
        event(
          f.id,
          f.title,
          f.date,
          f.themeId,
          f.decoration,
          false,
          "endDate" in f ? f.endDate : f.date,
        ),
      ),
    ],
  };
}
