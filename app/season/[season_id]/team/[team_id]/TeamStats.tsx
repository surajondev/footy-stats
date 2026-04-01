import Image from "next/image";
import { highestNumber } from "@/lib/utilsFun";
import GoalDistribution from "./GoalDistribution";
import { CornerComparions } from "./CornerComparions";

const TeamStats = ({ data }: any) => {
  const highestXg: number = highestNumber(
    data?.xg_for_avg_overall,
    data?.xg_for_avg_home,
    data?.xg_for_avg_away,
  );

  const highestXgAgainst = highestNumber(
    data?.xg_against_avg_overall,
    data?.xg_against_avg_home,
    data?.xg_against_avg_away,
  );
  const PillBar = ({
    name,
    value,
    maxScale,
    color,
  }: {
    name: string;
    value: number;
    maxScale: number;
    color: string;
  }) => {
    const widthPercentage = (value / maxScale) * 100;

    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between w-full">
          <p className="text-nomal font-base text-gray-600 dark:text-gray-400">
            {name}
          </p>
          <p className="text-medium font-base text-gray-700 dark:text-gray-300 font-mono">
            {value}
          </p>
        </div>
        <div className="w-full h-4 rounded-full bg-muted-background">
          <div
            className="h-4 rounded-full"
            style={{ width: `${widthPercentage}%`, backgroundColor: color }}
          />
        </div>
      </div>
    );
  };

  const StatsCard = ({ title, value, subtext }: any) => {
    return (
      <div className="rounded-lg px-4 py-4 space-y-2 border-[1px]">
        <p className="text-sm font-sans text-gray-700 dark:text-gray-200">
          {title}
        </p>
        <p className="text-xl font-mono font-medium">{value}</p>
        <p className="text-xs font-sans font-light text-gray-700 dark:text-gray-300">
          {subtext}
        </p>
      </div>
    );
  };

  return (
    <div className="py-10 space-y-10">
      <div className="flex items-center p-8 gap-4 border-[1px] rounded-lg">
        <Image src={data?.image} width={100} height={100} alt={data?.name} />
        <div className="space-y-0">
          <h1 className="font-semibold font-mono text-2xl">{data?.name}</h1>
          <p className="text-primary font-sans font-medium">{data?.season}</p>
          <div className="flex gap-4 pt-2">
            <div className="bg py-2 px-4 bg-muted-background">
              <p className="text-secondary-foreground text-xs">Leageu POS</p>
              <p className="text-secondary-foreground text-sm font-bold">
                {data.table_position}
              </p>
            </div>
            <div className="bg py-2 px-4 bg-muted-background">
              <p className="text-secondary-foreground text-xs">
                Points Per Game
              </p>
              <p className="text-secondary-foreground text-sm font-bold">
                {data.seasonPPG_overall}
              </p>
            </div>
            <div className="bg py-2 px-4 bg-muted-background">
              <p className="text-secondary-foreground text-xs">Win Rate</p>
              <p className="text-secondary-foreground text-sm font-bold">
                {data.winPercentage_overall}%
              </p>
            </div>
          </div>
        </div>
      </div>
      <GoalDistribution
        name="Goal Scored Distribution"
        data={data?.goalScoredRange}
        fill="#059669"
        label="goal scored"
      />
      <GoalDistribution
        name="Goal Conceded Distribution"
        data={data?.goalConceedRange}
        fill="#dc2626"
        label="goal conceded"
      />
      <div>
        <div className="border-l-4 border-primary">
          <h2 className="pl-2 font-mono text-xl">xG Game</h2>
        </div>
        <div className="grid grid-cols-2 pt-6 gap-x-8">
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 pb-4">
              xG Distribution
            </h3>
            <PillBar
              value={data?.xg_for_avg_overall}
              name="xG Overal"
              maxScale={Math.ceil(highestXg)}
              color="#059669"
            />
            <PillBar
              value={data?.xg_for_avg_home}
              name="xG Home"
              maxScale={Math.ceil(highestXg)}
              color="#059669"
            />
            <PillBar
              value={data?.xg_for_avg_away}
              name="xG Away"
              maxScale={Math.ceil(highestXg)}
              color="#059669"
            />
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 pb-4">
              xG Conceed Distribution
            </h3>
            <PillBar
              value={data?.xg_against_avg_overall}
              name="xG Against Overall"
              maxScale={Math.ceil(highestXgAgainst)}
              color="#dc2626"
            />
            <PillBar
              value={data?.xg_against_avg_home}
              name="xG Against Home"
              maxScale={Math.ceil(highestXgAgainst)}
              color="#dc2626"
            />
            <PillBar
              value={data?.xg_against_avg_away}
              name="xG Against Away"
              maxScale={Math.ceil(highestXgAgainst)}
              color="#dc2626"
            />
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="border-l-4 border-primary">
          <h2 className="pl-2 font-mono text-xl">Corner Goals</h2>
        </div>
        <div className="grid md:grid-cols-4 grid-cols-2 gap-x-4">
          <StatsCard
            title="Total Corners won"
            value={data?.cornersTotal_overall}
            subtext={`${(data?.cornersTotal_overall / 38).toFixed(2)} per match avg`}
          />
          <StatsCard
            title="Corners conceded"
            value={data?.cornersAgainst_overall}
            subtext={`${(data?.cornersAgainst_overall / 38).toFixed(2)} per match avg`}
          />
          <StatsCard
            title="Corners ratio won/conceed"
            value={data?.cornerRation}
            subtext={`${data?.cornerRation === 1.0 ? "equal" : "more"} corners ${data?.cornerRation > 1 ? "won" : data?.cornerRation < 1 ? "conceed" : ""}`}
          />
          <StatsCard
            title="Total match corners"
            value={data?.cornersTotalAVG_overall}
            subtext="avg all corners per match"
          />
        </div>
        <CornerComparions chartData={data?.cornerComparison} />
      </div>
    </div>
  );
};

export default TeamStats;
