"use client"
import React from 'react';
import { Box, Input, Label } from "@/components/ui-elements";

interface Props extends React.HTMLAttributes<HTMLDivElement> {
    labelVal: string
    inputProps?: React.InputHTMLAttributes<HTMLInputElement>
    labelProps?: React.LabelHTMLAttributes<HTMLLabelElement>
    rightIcon?: React.ReactNode
}


export const TextField = React.forwardRef<HTMLDivElement, Props>(
    ({ className, labelVal, inputProps, labelProps, rightIcon, ...props }, ref) => {
        return (
            <Box className={`input-group ${className || ''}`} ref={ref} {...props}>
                <Input {...inputProps} required placeholder=" " />
                <Label {...labelProps}>{labelVal}</Label>
                {rightIcon && (
                    // <Box
                    //     className="input-group-append absolute flex justify-center items-center top-0 right-[5px] bottom-0">
                    //     {rightIcon}
                    // </Box>
                    <Box className="absolute right-2 top-0 bottom-0 flex items-center">
                        {rightIcon}
                    </Box>
                )}
            </Box>
        );
    }
);

TextField.displayName = 'TextField';
