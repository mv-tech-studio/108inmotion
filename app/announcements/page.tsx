import { redirect } from "next/navigation";
export const metadata = { title: "Announcement Studio · The Forge", robots: { index: false, follow: false } };
// The public website no longer hosts an editor. Forge owns authentication and projects.
export default function AnnouncementsPage() {
  const origin = process.env.NEXT_PUBLIC_SITE_CONTROL_ADMIN_ORIGIN ?? "https://mvsingh.in";
  redirect(new URL("/forge/studio", origin).href);
}
