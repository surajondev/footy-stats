import Image from "next/image";
import GoalDistribution from "./GoalDistribution";

const TeamStats = ({ data }: any) => {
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
    </div>
  );
};

export default TeamStats;
