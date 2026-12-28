import { readPublication } from "@/lib/site-control/server";

export const dynamic = "force-dynamic";
export async function GET() {
  return Response.json(
    { publication: await readPublication("studio") },
    { headers: { "Cache-Control": "no-store" } },
  );
}
