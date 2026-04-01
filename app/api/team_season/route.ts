import { NextRequest } from "next/server";
import { BASE_URL_API } from "@/lib/CONSTANTS/url";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const season_id = req.nextUrl.searchParams.get("season_id");
  const team_id = req.nextUrl.searchParams.get("team_id");

  const res = await fetch(
    `${BASE_URL_API}/league-teams?key=${process.env.FOOTY_STATS_KEY}&season_id=${season_id}&include=stats`,
  );

  const data = await res?.json();
  const currentTeamData: any = data?.data?.find(
    (ele: any) => ele?.id === parseInt(team_id || "0"),
  );

  const goalScored = (data: any) => {
    let goaldMinCount = {
      "1_to_30": 0,
      "31_to_45": 0,
      "46_to_65": 0,
      "66_to_90": 0,
      "45_plus": 0,
      "90_plus": 0,
    };
    for (let i of data) {
      if (i.includes("+") && parseInt(i) === 45) {
        goaldMinCount["45_plus"]++;
      } else if (i.includes("+") && parseInt(i) === 90) {
        goaldMinCount["90_plus"]++;
      } else if (parseInt(i) <= 30) {
        goaldMinCount["1_to_30"]++;
      } else if (parseInt(i) > 30 && parseInt(i) <= 45) {
        goaldMinCount["31_to_45"]++;
      } else if (parseInt(i) > 45 && parseInt(i) <= 65) {
        goaldMinCount["46_to_65"]++;
      } else if (parseInt(i) > 65 && parseInt(i) <= 90) {
        goaldMinCount["66_to_90"]++;
      }
    }
    return goaldMinCount;
  };

  const mergeObject = (obj1: any, obj2: any) => {
    console.log(obj1, obj2);
    const merged = Object.keys(obj1).reduce((acc: any, key) => {
      acc[key] = (obj1[key] || 0) + (obj2[key] || 0);
      return acc;
    }, {});

    return merged;
  };

  const cornerComparison = () => {
    const currentTeamCorners = [
      {
        id: currentTeamData?.id,
        name: currentTeamData?.name,
        corners: currentTeamData?.stats?.cornersTotal_overall,
      },
    ];

    const cornerGoal = data?.data?.map((team: any) => {
      if (team?.id === currentTeamData?.id) return;
      return {
        id: team?.id,
        name: team?.name,
        corners: team?.stats?.cornersTotal_overall,
      };
    });

    cornerGoal.sort((a: any, b: any) => b.corners - a.corners);

    return [...currentTeamCorners, ...cornerGoal?.splice(0, 4)];
  };

  const payload = {
    id: team_id,
    name: currentTeamData?.name,
    image: currentTeamData?.image,
    season: `Premier League ${currentTeamData?.season}`,
    seasonPPG_overall: currentTeamData?.stats?.seasonPPG_overall,
    winPercentage_overall: currentTeamData?.stats?.winPercentage_overall,
    table_position: currentTeamData?.table_position,
    goalScoredRange: mergeObject(
      goalScored(currentTeamData?.stats?.seasonGoals_home),
      goalScored(currentTeamData?.stats?.seasonGoals_away),
    ),
    goalConceedRange: mergeObject(
      goalScored(currentTeamData?.stats.seasonConceded_home),
      goalScored(currentTeamData?.stats.seasonConceded_away),
    ),
    xg_for_avg_overall: currentTeamData?.stats?.xg_for_avg_overall,
    xg_for_avg_home: currentTeamData?.stats?.xg_for_avg_home,
    xg_for_avg_away: currentTeamData?.stats?.xg_for_avg_away,
    xg_against_avg_overall: currentTeamData?.stats?.xg_against_avg_overall,
    xg_against_avg_home: currentTeamData?.stats?.xg_against_avg_home,
    xg_against_avg_away: currentTeamData?.stats?.xg_against_avg_away,
    cornersTotal_overall: currentTeamData?.stats?.cornersTotal_overall,
    cornersAgainst_overall: currentTeamData?.stats?.cornersAgainst_overall,
    cornerRation: (
      currentTeamData?.stats?.cornersTotal_overall /
      currentTeamData?.stats?.cornersAgainst_overall
    ).toFixed(2),
    cornersTotalAVG_overall: currentTeamData?.stats?.cornersTotalAVG_overall,
    cornerComparison: cornerComparison(),
  };

  return Response.json({ success: true, data: payload });
}
