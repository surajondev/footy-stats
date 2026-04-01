import { seasonList } from "@/lib/CONSTANTS/premierleague";
import Link from "next/link";

const page = () => {
  return (
    <div className="grid grid-cols-2 gap-4 py-10">
      {seasonList?.map((season: any) => {
        return (
          <Link key={season?.id} href={`/season/${season?.id}`}>
            <div className="bg-[#131B2E] rounded-lg p-6 space-y-6 cursor-pointer">
              <div className="bg-[rgba(104,219,169,0.2)] text-[#68DBA9] py-1 px-3 rounded-full w-fit">
                <p className="text-sm">Premier League</p>
              </div>
              <h2 className="text-[#DAE2FD] text-[60px] font-bold font-mono">
                {season?.name?.toString()?.slice(0, 4) +
                  "-" +
                  season?.name?.toString()?.slice(4)}
              </h2>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default page;
