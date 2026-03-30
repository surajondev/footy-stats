"use client";

import CustomTable from "@/components/ui/custom/CustomTable";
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
  const router = useRouter();

  return (
    <div className="py-10">
      <CustomTable
        header={header}
        data={data?.data?.data?.league_table}
        onClick={(data: any) => {
          console.log(data);
          router.push(`/season/${season_id}/team/${data?.id}`);
        }}
      />
    </div>
  );
};

export default PLTable;
