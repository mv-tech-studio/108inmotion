import { notFound, permanentRedirect } from "next/navigation";
import { LEGACY_STUDIO_ROUTES } from "@/lib/studio-routes";

export function generateStaticParams() {
  return Object.keys(LEGACY_STUDIO_ROUTES).map(section => ({ section }));
}

export default async function LegacySectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const destination = LEGACY_STUDIO_ROUTES[section];
  if (!destination) notFound();
  permanentRedirect(`/${destination}`);
}
