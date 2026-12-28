import tokens from "./theme-tokens.json";
import { effectiveTheme, type Publication, type SiteTheme } from "./core";

const rgb = (hex: string) =>
  hex
    .match(/[a-f\d]{2}/gi)!
    .slice(0, 3)
    .map((x) => parseInt(x, 16));
const mix = (a: string, b: string, weight: number) =>
  rgb(a).map((n, i) => Math.round(n * (1 - weight) + rgb(b)[i] * weight));
function colour(theme: SiteTheme, role: string, hex: string) {
  const channels = rgb(hex);
  const light = (Math.max(...channels) + Math.min(...channels)) / 510;
  const saturation = (Math.max(...channels) - Math.min(...channels)) / 255;
  const warm =
    channels[0] >= channels[2] * 1.1 &&
    channels[0] >= channels[1] &&
    saturation > 0.07;
  const c = theme.colors;
  if (role === "foreground")
    return rgb(
      warm
        ? light > 0.74
          ? c.accentSoft
          : c.accent
        : light > 0.72 || light < 0.36
          ? c.text
          : c.muted,
    );
  if (role === "border") return rgb(warm ? c.accent : c.border);
  if (role === "accent") return rgb(light > 0.74 ? c.accentSoft : c.accent);
  if (role === "paint")
    return rgb(
      light < 0.22
        ? c.background
        : warm
          ? light > 0.72
            ? c.accentSoft
            : c.accent
          : c.text,
    );
  if (warm && light < 0.65 && light > 0.3)
    return mix(c.surfaceRaised, c.accent, 0.25);
  return rgb(
    light < 0.08
      ? c.background
      : light < 0.18
        ? c.backgroundAlt
        : light < 0.3
          ? c.surface
          : c.surfaceRaised,
  );
}
export function themeVariables(
  theme: SiteTheme | null,
): Record<string, string> {
  if (!theme || theme.id === "original") return {};
  const c = theme.colors;
  const variables: Record<string, string> = {
    "--bg-primary": c.background,
    "--bg-secondary": c.backgroundAlt,
    "--surface": c.surface,
    "--surface-raised": c.surfaceRaised,
    "--text-primary": c.text,
    "--text-muted": c.muted,
    "--accent": c.accent,
    "--accent-soft": c.accentSoft,
    "--silver": c.muted,
    "--line": c.border,
    "--site-on-accent": c.onAccent,
  };
  for (const token of tokens) {
    const channels = colour(theme, token.role, token.hex);
    variables[token.name] = `rgb(${channels.join(" ")} / ${token.alpha})`;
  }
  return variables;
}
export function publicationVariables(config: Publication) {
  return themeVariables(effectiveTheme(config));
}
export function applySiteTheme(theme: SiteTheme | null) {
  const root = document.documentElement;
  const vars = themeVariables(theme);
  for (const token of tokens) root.style.removeProperty(token.name);
  for (const name of [
    "--bg-primary",
    "--bg-secondary",
    "--surface",
    "--surface-raised",
    "--text-primary",
    "--text-muted",
    "--accent",
    "--accent-soft",
    "--silver",
    "--line",
    "--site-on-accent",
    "color-scheme",
  ])
    root.style.removeProperty(name);
  Object.entries(vars).forEach(([name, value]) =>
    root.style.setProperty(name, value),
  );
  root.style.colorScheme = theme?.mode ?? "dark";
  root.dataset.siteTheme = theme?.id ?? "original";
  root.dataset.siteMode = theme?.mode ?? "dark";
}
