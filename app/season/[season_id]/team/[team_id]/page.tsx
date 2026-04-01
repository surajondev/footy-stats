import { Suspense } from "react";
import TeamStats from "./TeamStats";

export const page = async ({ params }: any) => {
  const { season_id, team_id } = await params;

  const data = await fetchData(season_id, team_id);

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <TeamStats data={data?.data} />
      </Suspense>
    </div>
  );
};

export const fetchData = async (season_id: any, team_id: any) => {
  const res = await fetch(
    `http://localhost:3000/api/team_season?season_id=${season_id}&team_id=${team_id}`,
  );

  return await res?.json();
};

export default page;
