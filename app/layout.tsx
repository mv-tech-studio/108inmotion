import type { Metadata } from "next";
import type { CSSProperties } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { IdentityProvider } from "@/context/identity-provider";
import { StudioShell } from "@/components/experience/studio-interactive";
import { supabase } from "@/lib/supabase";
import type { IdentityProfile } from "@/lib/supabase";
import { readPublication } from "@/lib/site-control/server";
import { effectiveTheme, EMPTY_PUBLICATION } from "@/lib/site-control/core";
import { themeVariables } from "@/lib/site-control/theme";
import { SiteControlProvider } from "@/context/site-control";

const geistSans = localFont({
  src: "./fonts/geist.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const fraunces = localFont({
  src: [
    {
      path: "./fonts/fraunces-normal.woff2",
      weight: "400 600",
      style: "normal",
    },
    {
      path: "./fonts/fraunces-italic.woff2",
      weight: "400 600",
      style: "italic",
    },
  ],
  variable: "--font-fraunces",
  display: "swap",
  preload: true,
});

const SITE_URL = "https://studio.mvsingh.in";
const TITLE = "108 in motion — Websites, SEO & GEO, Software & Automation";
const DESCRIPTION =
  "Websites that bring your story to life. Content, SEO and GEO, custom software, and automation for professionals, businesses, and people doing meaningful work. Based in Punjab, India.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "108 in motion",
    "website development Punjab",
    "business automation India",
    "custom software Punjab",
    "AI integration for small business",
    "SEO GEO Punjab",
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "108 in motion",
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
  name: "108 in motion",
  url: SITE_URL,
  description: DESCRIPTION,
  slogan: "Your work. Your story. Brought to life.",
  areaServed: [
    { "@type": "AdministrativeArea", name: "Punjab, India" },
    { "@type": "Country", name: "India" },
  ],
  serviceType: [
    "Website Development",
    "Custom Software Development",
    "Content Strategy and Writing",
    "Customer Communication Systems",
    "Business Process Automation",
    "AI Integration",
    "SEO & GEO Visibility",
  ],
  founder: {
    "@type": "Person",
    name: "Manvir Singh",
    alternateName: ["MV Singh"],
    sameAs: [
      "https://linkedin.com/in/mvsingh02",
      "https://github.com/mvsingh07",
    ],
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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [identity, publication] = await Promise.all([
    getIdentityProfile(),
    readPublication("studio", true),
  ]);
  const theme = effectiveTheme(publication?.config ?? EMPTY_PUBLICATION);

  return (
    <html
      lang="en"
      data-theme="dark"
      data-site-theme={theme?.id ?? "original"}
      data-site-mode={theme?.mode ?? "dark"}
      style={
        {
          ...themeVariables(theme),
          colorScheme: theme?.mode ?? "dark",
        } as CSSProperties
      }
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
          <SiteControlProvider initial={publication}>
            <StudioShell>{children}</StudioShell>
          </SiteControlProvider>
        </IdentityProvider>
      </body>
    </html>
  );
}
