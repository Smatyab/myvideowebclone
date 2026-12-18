"use client"
import { Box } from "@/components/ui-elements";
import React, { useEffect, useState } from "react";
import { isMobileDevice, separateTemplateColumns } from "@/utils/utils";
import { useScreenWidth } from "@/utils/screen-size";
import { ITemplateData } from "@/interface/iCategory";
import TemplateBox from "@/components/layout/TemplateBox";

interface Props {
    templates: ITemplateData[]
    defaultLoaded?: boolean
    isTouchDevice?: boolean
    isLoggedIn?: boolean
}
interface IGrid {
    count: number
    gap: number
}
export default function TemplatesContainer({
    templates,
    defaultLoaded,
    isTouchDevice,
    isLoggedIn
}: Props): React.JSX.Element {
    const screenWidth: number = useScreenWidth();

    if (typeof isLoggedIn !== "undefined" && typeof isTouchDevice !== "undefined" && !isLoggedIn) {
        return (
            <Box className={'grid-layout'}>
                {templates.map((template: ITemplateData, index: number) => (
                    <TemplateBox
                        key={index}
                        template={template}
                        isMobile={isTouchDevice}
                        screenWidth={screenWidth}
                        priority={index < 8}
                    />
                ))}
            </Box>
        )
    }

    const [loaded, setLoaded] = useState<boolean>(!!defaultLoaded);
    const [isMobile, setIsMobile] = useState(false);

    const grid: IGrid = React.useMemo((): IGrid => {
        if (!loaded) {
            return { count: 4, gap: 16 };
        }
        switch (true) {
            case screenWidth >= 1200:
                return { count: 4, gap: 16 };
            case screenWidth >= 900:
                return { count: 4, gap: 16 };
            case screenWidth >= 600:
                return { count: 3, gap: 16 };
            default:
                return { count: 2, gap: 10 };
        }

    }, [screenWidth, loaded]);

    const gridTemplates: ITemplateData[][] = separateTemplateColumns(templates, grid.count);

    useEffect(() => {
        function handleLoaded(): void {
            !loaded && setLoaded(true);
            setIsMobile(isMobileDevice());
        }

        if (document.readyState === "complete") {
            handleLoaded();
        } else {
            window.addEventListener("load", handleLoaded);
        }
        return (): void => {
            window.removeEventListener("load", handleLoaded);
        };
    }, []);

    return (
        <Box
            style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${grid.count}, minmax(0px, 1fr))`,
                columnGap: grid.gap,
            }}>

            {gridTemplates.map((chunk: ITemplateData[], chunkIndex: number) => (
                <Box key={chunkIndex}>
                    {chunk.map((template: ITemplateData, index: number) => (
                        <TemplateBox
                            key={index}
                            template={template}
                            screenWidth={screenWidth}
                            isMobile={isMobile}
                            priority={index < 2}
                        />
                    ))}
                </Box>
            ))}
        </Box>
    )
}