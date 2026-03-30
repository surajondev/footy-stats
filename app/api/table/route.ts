import { NextRequest } from "next/server";
import { BASE_URL_API } from "@/lib/CONSTANTS/url";

export const dynamic = "force-dynamic"; // change to dynamic since you're reading query params

export async function GET(req: NextRequest) {
  const season_id = req.nextUrl.searchParams.get("season_id");

  const res = await fetch(
    `${BASE_URL_API}/league-tables?key=${process.env.FOOTY_STATS_KEY}&season_id=${season_id}`,
  );

  const data = await res?.json();

  return Response.json({ data });
}
