"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Input } from "./input";
import { useState } from "react";
import { ChevronDown, Search, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { Button } from "./button";
import CustomSelect from "./custom/CustomSelect";
import { useAppContext } from "@/context/AppContext";
import { seasonList } from "@/lib/CONSTANTS/premierleague";
import Image from "next/image";
import { useRouter } from "next/navigation";

const Nav = [
  {
    id: "table",
    name: "Table",
    link: "/",
  },
  {
    id: "player-stats",
    name: "Player Stats",
    link: "/player-stats",
  },
  {
    id: "team-stats",
    name: "Team Stats",
    link: "/team-stats",
  },
];

const TopNav = () => {
  const pathname = usePathname();
  const [search, setSearch] = useState("");
  const { setTheme, theme } = useTheme();
  const {
    setSeason,
    season,
    currentTeam,
    currentSeasonTeamList,
    setCurrentTeam,
  } = useAppContext();
  const router = useRouter();
  return (
    <div className="py-4 sticky top-0 bg-background z-100">
      <div className="flex justify-between">
        <div className="flex gap-8 justify-between items-center">
          <Image
            src="/icon/pl.png"
            alt="premier league"
            height={48}
            width={100}
            className="dark:invert-100"
          />
          {Nav?.map((item) => {
            return (
              <Link href={item?.link} key={item?.id}>
                <div className="group">
                  <p
                    className={`text-sm font-mono font-medium ${pathname === item?.link ? "text-primary font-bold" : "text-foreground"}`}
                  >
                    {item?.name}
                  </p>
                  <div className="h-[2px] bg-primary scale-x-0 origin-left transition duration-200 ease-in-out group-hover:scale-x-100" />
                </div>
              </Link>
            );
          })}
          {pathname?.startsWith("/season") && !pathname?.includes("team") && (
            <CustomSelect
              list={seasonList}
              selected={season}
              onSelect={(id: number) => {
                setSeason(id);
                router.push(`/season/${season}`);
              }}
              trigger={
                <div className="flex gap-2 items-center cursor-pointer">
                  <p className="text-sm font-mono font-medium">
                    {seasonList?.find((ele: any) => ele?.id === season)?.name}
                  </p>
                  <ChevronDown className="size-4" />
                </div>
              }
            />
          )}
          {pathname?.startsWith("/season") && pathname?.includes("team") && (
            <CustomSelect
              list={currentSeasonTeamList}
              selected={currentTeam}
              onSelect={(id: number) => {
                setCurrentTeam(id);
                router.push(`/season/${season}/team/${id}`);
              }}
              trigger={
                <div className="flex gap-2 items-center cursor-pointer">
                  <p className="text-sm font-mono font-medium">
                    {
                      currentSeasonTeamList?.find(
                        (ele: any) => ele?.id === currentTeam,
                        // @ts-ignore
                      )?.name
                    }
                  </p>
                  <ChevronDown className="size-4" />
                </div>
              }
            />
          )}
        </div>
        <div className="flex gap-6">
          <div className="relative">
            <Input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="relative pl-7"
            />
            <Search className="size-4 text-gray-400 absolute top-2 left-2" />
          </div>
          <Button
            variant="default"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="dark:bg-primary dark:border-none bg-white border-gray-400 border-[1px]"
          >
            <Sun className="dark:text-gray-200 text-gray-800" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TopNav;
