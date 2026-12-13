import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { IdentityProvider } from "@/context/identity-provider";
import { supabase } from "@/lib/supabase";
import type { IdentityProfile } from "@/lib/supabase";

const geistSans = localFont({
  src: "./fonts/geist.ttf",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-normal.ttf", weight: "400 600", style: "normal" },
    { path: "./fonts/fraunces-italic.ttf", weight: "400 600", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

const SITE_URL = "https://studio.mvsingh.in";
const TITLE = "MV Studios — Websites, Systems & Automation";
const DESCRIPTION =
  "MV Studios builds websites, business systems, and automation for ambitious businesses in Punjab, India, and beyond.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "MV Studios", "website development Punjab", "business automation India",
    "custom software Punjab", "AI integration for small business", "SEO GEO Punjab",
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "MV Studios",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const STUDIO_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "MV Studios",
  url: SITE_URL,
  description: DESCRIPTION,
  slogan: "Punjab → India → Beyond",
  areaServed: [
    { "@type": "AdministrativeArea", name: "Punjab, India" },
    { "@type": "Country", name: "India" },
  ],
  serviceType: [
    "Website Development",
    "Business Systems (CMS/CRM)",
    "Business Process Automation",
    "AI Integration",
    "SEO & GEO Visibility",
  ],
  founder: {
    "@type": "Person",
    name: "Manvir Singh",
    alternateName: ["MV Singh"],
    sameAs: ["https://linkedin.com/in/mvsingh02", "https://github.com/mvsingh07"],
  },
};

async function getIdentityProfile(): Promise<IdentityProfile | null> {
  try {
    const { data } = await supabase
      .from("identity_profile")
      .select("*")
      .eq("username", "mvsingh")
      .single();
    return (data as IdentityProfile) || null;
  } catch {
    return null;
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const identity = await getIdentityProfile();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STUDIO_JSON_LD) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <IdentityProvider initial={identity}>
          {children}
        </IdentityProvider>
      </body>
    </html>
  );
}
