import { Suspense } from "react";
import { BASE_APP_URL } from "@/lib/CONSTANTS/url";
import PLTable from "./PLTable";

export default async function Home({ params }: any) {
  const { season_id } = await params;
  const data = await FetchTable(season_id);

  return (
    <div>
      <Suspense fallback="loading...">
        <PLTable data={data} season_id={season_id} />
      </Suspense>
    </div>
  );
}

const FetchTable = async (season_id: any) => {
  const res = await fetch(`${BASE_APP_URL}/api/table?season_id=${season_id}`);
  return await res.json();
};
