"use client";

import { createContext, useContext, useState } from "react";
import { seasonList } from "@/lib/CONSTANTS/premierleague";

const AppContext = createContext({
  season: seasonList?.[seasonList?.length - 1]?.id as Number,
  setSeason: (season: any) => {},
});

export const AppContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [season, setSeason] = useState(
    seasonList?.[seasonList?.length - 1]?.id,
  );

  return (
    <AppContext.Provider value={{ season, setSeason }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
