"use client";

import { createContext, useContext, ReactNode } from "react";
import { INavbarResponse } from "@/interface/iNavbar";

interface NavContextType {
    headerHierarchy: INavbarResponse | null;
}

const NavContext = createContext<NavContextType>({
    headerHierarchy: null,
});

export const NavProvider = ({
    children,
    headerHierarchy,
}: {
    children: ReactNode;
    headerHierarchy: INavbarResponse | null;
}) => {
    return (
        <NavContext.Provider value={{ headerHierarchy }}>
            {children}
        </NavContext.Provider>
    );
};

export const useNavContext = () => useContext(NavContext);
