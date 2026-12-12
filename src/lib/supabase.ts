import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  project_role: string | null;
  message: string;
  created_at: string;
  is_read: boolean;
  source: "portfolio" | "brand" | "studio";
};

export type NavLink = { label: string; href: string; order: number };
export type HubTextState = { title: string; subtitle: string };

export type AboutParagraph = { text: string; italic: boolean };
export type AboutStat = { value: string; label: string };

export type IdentityProfile = {
  id: string;
  username: string;
  display_name: string;
  tagline: string;
  email: string | null;
  phone: string | null;
  logo_dark_url: string | null;
  logo_light_url: string | null;
  favicon_url: string | null;
  site_url: string;
  meta_title: string;
  meta_description: string | null;
  linkedin_url: string | null;
  github_url: string | null;
  twitter_url: string | null;
  instagram_url: string | null;
  nav_links: NavLink[];
  hub_text_states: HubTextState[];
  footer_text: string;
  about_eyebrow: string | null;
  about_headline: string | null;
  about_paragraphs: AboutParagraph[] | null;
  about_stats: AboutStat[] | null;
  created_at: string;
  updated_at: string;
};
