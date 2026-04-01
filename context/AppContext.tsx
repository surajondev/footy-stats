"use client";

import { createContext, useContext, useState } from "react";
import { seasonList } from "@/lib/CONSTANTS/premierleague";

const AppContext = createContext({
  season: seasonList?.[seasonList?.length - 1]?.id as Number,
  setSeason: (season: any) => {},
  currentSeasonTeamList: [],
  setCurrentSeasonTeamList: (teamList: any) => {},
  currentTeam: 0,
  setCurrentTeam: (teamId: any) => {},
});

export const AppContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [season, setSeason] = useState(
    seasonList?.[seasonList?.length - 1]?.id,
  );
  const [currentSeasonTeamList, setCurrentSeasonTeamList] = useState<any>([]);
  const [currentTeam, setCurrentTeam] = useState(0);

  return (
    <AppContext.Provider
      value={{
        season,
        setSeason,
        currentSeasonTeamList,
        setCurrentSeasonTeamList,
        currentTeam,
        setCurrentTeam,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
