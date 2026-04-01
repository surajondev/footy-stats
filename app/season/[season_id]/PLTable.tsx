"use client";

import CustomTable from "@/components/ui/custom/CustomTable";
import { useAppContext } from "@/context/AppContext";
import { useRouter } from "next/navigation";

const header = [
  {
    id: "rank",
    name: "Rank",
    type: "rank",
  },
  {
    id: "name",
    name: "Team",
  },
  {
    id: "matchesPlayed",
    name: "MP",
  },
  {
    id: "points",
    name: "Points",
  },
  {
    id: "seasonWins_overall",
    name: "Wins",
  },
  {
    id: "seasonLosses_overall",
    name: "Losses",
  },
  {
    id: "seasonDraws_overall",
    name: "Draws",
  },
  {
    id: "seasonGoals",
    name: "Goal",
  },
];

const PLTable = ({ data, season_id }: { data: any; season_id: any }) => {
  const leagueTable = data?.data?.data?.league_table;
  const router = useRouter();
  const { setCurrentSeasonTeamList, setCurrentTeam } = useAppContext();

  return (
    <div className="py-10">
      <CustomTable
        header={header}
        data={data?.data?.data?.league_table?.map(
          (item: any, index: number) => ({
            ...item,
            ...{ bgColor: index > 16 && "#dc2626" },
          }),
        )}
        onClick={(data: any) => {
          router.push(`/season/${season_id}/team/${data?.id}`);
          setCurrentTeam(data?.id);
          setCurrentSeasonTeamList(leagueTable);
        }}
      />
    </div>
  );
};

export default PLTable;
