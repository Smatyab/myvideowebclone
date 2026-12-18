import { IBg } from "@/interface/iCategory";
import React from "react";

export const getBackgroundStyle = (
    bg?: IBg,
    bgProps?: React.CSSProperties
): React.CSSProperties => {
    if (!bg) return {};

    if (bg.value === "0") {
        return bgProps ?? {};
    } else if (bg.value === "1") {
        return { backgroundColor: bg.color || "#FFFFFF" };
    } else if (bg.value === "2") {
        return {
            backgroundImage: `url(${bg.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
        };
    }
    return {};
};
