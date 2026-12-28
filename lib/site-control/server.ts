import { parsePublication, type PublishedRow } from "./core";

export async function readPublication(
  site: string,
  cached = false,
): Promise<PublishedRow | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  try {
    const response = await fetch(
      `${url}/rest/v1/website_publications?site_key=eq.${encodeURIComponent(site)}&select=site_key,revision,config,updated_at`,
      {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        ...(cached
          ? { next: { revalidate: 15 } }
          : { cache: "no-store" as const }),
        signal: AbortSignal.timeout(2500),
      },
    );
    if (!response.ok) return null;
    const rows: unknown = await response.json();
    if (!Array.isArray(rows) || !rows[0] || rows[0].site_key !== site)
      return null;
    const config = parsePublication(rows[0].config);
    return config ? { ...rows[0], config } : null;
  } catch {
    return null;
  }
}
