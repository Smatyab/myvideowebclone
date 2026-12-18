import {ALink, Box, Button} from "@/components/ui-elements";
import React from "react";
import {appendClassToDynamicTag} from "@/styles/font-size";

type PropsType = {
    title?: string;
    point?: React.ReactNode;
    buttonName?: string;
    path?: string;
    buttonSpace?: string;
    imageSection?: React.ReactNode;
    openInNewPage?: boolean;
    noFollow?: boolean;
    hasBgImage?: boolean;
};

export default function RightImageVideo({
                                            title,
                                            point,
                                            buttonName,
                                            path,
                                            buttonSpace,
                                            imageSection,
                                            openInNewPage,
                                            noFollow,
                                        }: PropsType) {
    return (
        <Box
            className={`flex w-full my-14 max-sm:my-7 max-sm:px-[10px] ${
                imageSection ? "xl:px-[7%] xl:w-[92%]" : "lg:w-[60%]"
            }   mx-auto max-w-600 items-center lg:flex-row flex-col`}
        >
            <Box className="flex-1 flex justify-center max-lg:order-2 max-lg:w-[100%]">
                <Box
                    className={`w-[90%] flex flex-col ${
                        path && buttonName ? "gap-[20px]" : ""
                    } max-lg:w-[80%] max-sm:w-[100%] ${
                        !imageSection
                            ? "bg-white border border-gray-100 rounded-2xl shadow-sm px-6 py-6 max-sm:px-4 max-sm:py-4"
                            : ""
                    }`}
                >
                    {title?.trim() &&
                        <Box
                            dangerouslySetInnerHTML={{
                                __html: appendClassToDynamicTag(title.trim().startsWith("<h") ? title : `<h2>${title}</h2>`),
                            }}
                            className={`
                max-sm:text-left 
                ${
                                imageSection && buttonName
                                    ? "text-justify"
                                    : imageSection || buttonName
                                        ? "text-center"
                                        : "text-justify"
                            }
              `}
                        />
                    }
                    <Box className={`${imageSection ? "text-left" : "text-justify"} max-sm:text-left`}>
                        {point}
                    </Box>

                    {path && buttonName && (
                        <Box
                            className={`flex ${
                                !imageSection && "justify-center"
                            } max-sm:justify-center`}
                        >
                            <ALink
                                href={path}
                                enableRipple={false}
                                style={{margin: imageSection ? "" : "auto"}}
                                {...(openInNewPage && {target: "_blank"})}
                                {...(noFollow && {rel: "nofollow"})}
                            >
                                <Button
                                    style={{
                                        background:
                                            "linear-gradient(268.03deg, #5961F8 -0.66%, #15D8C5 100%, #15D8C5 100%)",
                                        width: "fit-content",
                                        fontSize: "18px",
                                        textTransform: "unset",
                                        borderRadius: "5px",
                                        fontWeight: "500",
                                        color: "white",
                                        padding: "8px 20px",
                                        display: buttonName ? "block" : "none",
                                        marginLeft: buttonSpace ?? "40px",
                                    }}
                                    className="bg_linear max-lg:mx-auto text-[14px] 2sm:text-[17px]"
                                >
                                    {buttonName}
                                </Button>
                            </ALink>
                        </Box>
                    )}
                </Box>
            </Box>
            {imageSection && (
                <Box
                    className="flex-1 justify-center"
                    style={{display: imageSection ? "flex" : "none"}}
                >
                    {imageSection}
                </Box>
            )}
        </Box>
    );
}
