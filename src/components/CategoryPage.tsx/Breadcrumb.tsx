import React from "react";
import { ChevronRight } from "lucide-react";
import { ALink, Box, Span } from "@/components/ui-elements";

interface BreadcrumbItem {
    name: string;
    path?: string;
    target?: number;
    rel?: number;
}

interface BreadcrumbProps {
    data: BreadcrumbItem[];
    align?: "start" | "center";
}

const convertToReadableText = (text: string): string => {
    return text
        ?.replace(/-+/g, " ")
        ?.replace(/(?:^|\s)\S/g, (char) => char.toUpperCase());
};

const Breadcrumb: React.FC<BreadcrumbProps> = ({ data, align = "center" }) => {
    const isStart = align === "start";
    const textAlign = isStart ? "text-left" : "text-center sm:text-center";
    const justify = isStart ? "justify-start" : "justify-start sm:justify-center";
    const linkClass = `${textAlign} text-black/90 hover:text-black text-sm sm:text-base md:text-md font-medium whitespace-nowrap transition-all duration-300`;
    const currentClass = `${textAlign} text_linear font-medium text-base sm:text-md md:text-md whitespace-nowrap`;

    return (
        <Box
            className={`mt-2 flex w-full min-w-0 ${justify} items-center flex-nowrap overflow-x-auto whitespace-nowrap
            [-webkit-overflow-scrolling:touch] scroll_none`}
        >
            {data.map((item, index) => {
                const isLast = index === data.length - 1;
                return (
                    <Box
                        key={index}
                        className="flex items-center flex-nowrap shrink-0"
                    >
                        {item?.path && !isLast ? (
                            <ALink href={item.path} className={linkClass}>
                                {convertToReadableText(item.name)}
                            </ALink>
                        ) : (
                            <Span className={currentClass}>
                                {convertToReadableText(item.name)}
                            </Span>
                        )}

                        {!isLast && (
                            <Span
                                className="mx-2 inline-flex shrink-0 items-center text-black opacity-60"
                                aria-hidden
                            >
                                <ChevronRight size={14} color="black" />
                            </Span>
                        )}
                    </Box>
                );
            })}
        </Box>
    );
};

export default Breadcrumb;
