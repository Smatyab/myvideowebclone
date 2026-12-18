'use client'
import { X } from "lucide-react";
import React, { useEffect, useRef } from 'react'
import { showBodyScroll, hideBodyScroll } from "@/utils/element-utils";
import { Box, Button, Span, Typography } from "@/components/ui-elements";
import { getFontSizeCss } from "@/styles/font-size";
import { createPortal } from "react-dom";
import { useScreenWidth } from "@/utils/screen-size";

interface Props {
    open: boolean
    onClose: () => void
    children: React.ReactNode
    title?: string
    showCloseIcon?: boolean
    isMarginLess?: boolean
}

export default function DialogModal({ showCloseIcon = true, ...props }: Props) {

    const screenWidth = useScreenWidth();
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (props.open) {
            hideBodyScroll();
        }
        return (): void => {
            showBodyScroll();
        }
    }, [props.open]);


    const handleClose = (e?: React.MouseEvent): void => {
        e?.preventDefault();
        e?.stopPropagation();
        showBodyScroll();
        window.setTimeout(() => {
            props.onClose();
        }, 0);
    };

    return (
        props.open &&
        (createPortal(
            <Box className={'fixed flex items-center justify-center top-0 left-0 right-0 bottom-0 z-[99999]'}
                style={{
                    overflowY: 'auto',
                    backgroundColor: "rgba(28,39,48,.5)",
                    backdropFilter: "blur(4px)"
                }}>

                <Box
                    className={'flex max-sm:fixed bottom-0 box-border max-sm:bg-white sm:rounded-xl max-sm:rounded-t-xl max-sm:w-full overflow-hidden'}
                    style={{
                        transition: 'transform 0.2s ease-in-out',
                        margin: 'auto 0',
                        // padding: '16px 48px',
                        willChange: 'transform'
                    }}>

                    <Box ref={ref}
                        className={`relative w-full h-auto sm:rounded-xl max-sm:rounded-t-xl overflow-hidden ${props.isMarginLess ? "" : "m-2"}`}>
                        {
                            screenWidth < 640 ? (
                                <Box className={'flex flex-col w-full h-auto'}>
                                    <Box
                                        className="flex justify-end">
                                        {
                                            props.title && (
                                                <Typography variant={"h1"} textSize={getFontSizeCss("h4_size")}
                                                    className='ml-2 w-full capitalize'>{props.title}</Typography>
                                            )
                                        }

                                        {
                                            showCloseIcon && (
                                                <Box>
                                                    <Button
                                                        className={'w-8 h-8 flex justify-center items-center bg-[rgba(17,23,29,.6)] rounded-[100px]'}
                                                        onClick={(ev) => handleClose(ev)}>
                                                        <X size={16} color="white" />
                                                    </Button>

                                                </Box>
                                            )
                                        }
                                    </Box>

                                    <Box className={'w-full h-auto flex justify-center items-center'}>
                                        {props.children}
                                    </Box>
                                </Box>
                            ) : (
                                props.children
                            )
                        }
                    </Box>
                    {
                        showCloseIcon && (
                            <Box
                                className="-right-10 max-sm:hidden"
                                style={{
                                    alignSelf: 'flex-start',
                                    order: '1',
                                    // padding: '0 8px',
                                    position: 'sticky',
                                    top: '16px',
                                }}>

                                <Button
                                    onClick={(ev) => handleClose(ev)}
                                    className={'w-8 h-8 flex justify-center items-center bg-[rgba(17,23,29,.6)] rounded-[100px]'}>
                                    <X size={16} color="white" />
                                </Button>
                            </Box>
                        )
                    }
                </Box>
            </Box>
            , document.body))
    )
}
