import React, { useState } from 'react';
import { Box, Span, TextField, Typography } from "@/components/ui-elements";
import { Eye, EyeOff } from "lucide-react";

export default function Password({ label, value, setValue, inputProps, showValidationError }: {
    label: string,
    value: string,
    setValue: (value: string) => void,
    inputProps?: React.InputHTMLAttributes<HTMLInputElement>,
    showValidationError?: boolean
}) {
    const [showPass, setShowPass] = useState<boolean>(false);
    const errorMessage = showValidationError && value.length < 6 ? "Password must be at least 6 characters." : "";
    return (
        <Box className="w-full">
            <TextField
                labelVal={label}
                rightIcon={
                    <Box
                        className={"w-10 h-10 cursor-pointer flex justify-center items-center transition-all duration-100 hover:bg-gray-200 rounded select-none"}
                        onMouseDown={(e: React.MouseEvent<HTMLDivElement>): void => {
                            e.preventDefault();
                        }}
                        onClick={(e: React.MouseEvent<HTMLDivElement>): void => {
                            e.preventDefault();
                            e.stopPropagation();
                            setShowPass(!showPass);
                        }}>
                        <Span className="input-group-text">
                            {
                                showPass ? (
                                    <EyeOff size={20} className="text-gray-500" />
                                ) : (
                                    <Eye size={20} className="text-gray-500" />
                                )
                            }
                        </Span>
                    </Box>
                }
                inputProps={{
                    autoComplete: 'current-password',
                    className: `w-full rounded-[10px] h-[50px] pl-[14px] pr-[47px] ${errorMessage ? 'border border-red-500 focus:border-red-500' : ''}`,
                    value: value,
                    type: showPass ? "text" : "password",
                    onChange: ((e: React.ChangeEvent<HTMLInputElement>): void => {
                        setValue(e.target.value);
                    }),
                    ...inputProps
                }} />
            {errorMessage && (
                <Typography textSize="text-[13px]" className="mt-1 text-red-500">
                    {errorMessage}
                </Typography>
            )}
        </Box>

    );
};