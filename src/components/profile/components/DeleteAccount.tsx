"use client"
import { Box, Button, Span, Typography, Ul, Li } from "@/components/ui-elements";
import DialogModal from "@/components/modals/DialogModal";
import { IUserBase } from "@/interface/iUser";
import React, { useState } from "react";
import toast from "react-hot-toast";
import api from "@/services/api";
import { removeSession } from "@/utils/auth-datas";

export default function DeleteAccount({ userBase, className }: { userBase: IUserBase, className?: string }) {

    const [openDeleteBox, setOpenDeleteBox] = useState(false);
    const [optVal, setOptVal] = useState<string>("");
    const otpInputsRef = React.useRef<Array<HTMLInputElement | null>>([]);
    const timerRef = React.useRef<number | null>(null);

    const [canResend, setCanResend] = useState<boolean>(false);
    const [resendTimer, setResendTimer] = useState<number>(30);
    const [otpResponse, setOtpResponse] = useState<number | null>(null);

    const otpLength = otpResponse ?? 6;
    const isValidOtp: boolean =
        otpResponse !== null &&
        optVal.length === otpResponse &&
        /^\d+$/.test(optVal);

    const clearTimer = (): void => {
        if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
        }
    };

    React.useEffect(() => {
        return () => {
            clearTimer();
        };
    }, []);

    const handleClose = (): void => {
        setOpenDeleteBox(false);
        setOptVal("");
        setOtpResponse(null);
        setCanResend(false);
        setResendTimer(30);
        clearTimer();
    };

    const startTimer = (): void => {
        clearTimer();
        setResendTimer(30);
        setCanResend(false);

        timerRef.current = window.setInterval(() => {
            setResendTimer((prev) => {
                if (prev <= 1) {
                    clearTimer();
                    setCanResend(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    function deleteAcc(): void {
        api.deleteUser({
            otp: optVal,
        }).then((res: IUserBase) => {
            if (!res.success) {
                toast.error(res.msg);
            } else {
                toast.success(res.msg);
                removeSession();
                window.location.reload();
            }
        }).catch((): void => {
            toast.error("Something went wrong");
        });
    }

    const sendOtp = async (): Promise<void> => {
        api.sentOtp({ type: "delete_acc" })
            .then((res): void => {
                if (res.success) {
                    toast.success(res.msg);
                    setOtpResponse(res.length);
                    setOptVal("");
                    startTimer();
                    setTimeout(() => {
                        otpInputsRef.current[0]?.focus();
                    }, 0);
                } else {
                    toast.error(res.msg);
                }
            }).catch((): void => {
                toast.error("Something went wrong");
            });
    };

    const handleClickOpen = async (): Promise<void> => {
        setOpenDeleteBox(true);
        sendOtp();
    };

    const updateOtpValue = (value: string, index: number): void => {
        const digits = value.replace(/\D/g, "").slice(0, 1);
        const otpArray = optVal.padEnd(otpLength, "").split("");
        otpArray[index] = digits;
        const newVal = otpArray.join("").slice(0, otpLength);
        setOptVal(newVal);

        if (digits && index < otpLength - 1) {
            otpInputsRef.current[index + 1]?.focus();
        }
    };

    const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>, index: number): void => {
        const pasteValue = e.clipboardData.getData("text").replace(/\D/g, "");
        if (!pasteValue) return;

        e.preventDefault();
        const maxPaste = otpLength - index;
        const pasted = pasteValue.slice(0, maxPaste);
        const otpArray = optVal.padEnd(otpLength, "").split("");

        for (let i = 0; i < pasted.length; i += 1) {
            otpArray[index + i] = pasted[i];
        }

        const newVal = otpArray.join("").slice(0, otpLength);
        setOptVal(newVal);

        const nextIndex = Math.min(index + pasted.length, otpLength - 1);
        setTimeout(() => {
            otpInputsRef.current[nextIndex]?.focus();
        }, 0);
    };

    const handleBackspace = (e: React.KeyboardEvent<HTMLInputElement>, index: number): void => {
        if (e.key !== "Backspace") return;

        const otpArray = optVal.padEnd(otpLength, "").split("");
        otpArray[index] = "";
        setOptVal(otpArray.join("").slice(0, otpLength));

        if (index > 0) {
            setTimeout(() => {
                otpInputsRef.current[index - 1]?.focus();
            }, 0);
        }
    };

    return (
        <Box className="max-sm:w-[50%]">
            <Button
                className={className || "bg-red-50 text-red-600 h-10.5 rounded-xl px-15 max-sm:w-full"}
                onClick={handleClickOpen}>
                Delete Account
            </Button>

            <DialogModal open={openDeleteBox} onClose={handleClose}>
                <Box className="py-8 px-6 rounded-3xl bg-white w-120 max-sm:w-full shadow-xl">

                    <Typography variant={"h3"} textSize="text-lg" className="font-semibold pb-4">
                        Delete your account?
                    </Typography>

                    <Typography className="pb-4 text-gray-600">
                        This action will <Span className="font-semibold text-red-600">permanently delete</Span> your account.
                    </Typography>

                    <Ul className="pl-6 pb-6 text-gray-600 list-disc space-y-1">
                        <Li>All created designs</Li>
                        <Li>All uploaded media</Li>
                    </Ul>

                    <Typography textSize="text-sm" className="pb-4 text-gray-500">
                        Enter the code sent to{' '}
                        <Span className="font-semibold text-gray-700">
                            {userBase.user.email}
                        </Span>
                    </Typography>

                    <Box className="flex justify-center gap-3 mb-4">
                        {[...Array(otpLength)].map((_, index) => (
                            <input
                                key={index}
                                ref={(el) => {
                                    otpInputsRef.current[index] = el;
                                }}
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                maxLength={1}
                                value={optVal[index] || ""}
                                onChange={(e) => updateOtpValue(e.target.value, index)}
                                onKeyDown={(e) => handleBackspace(e, index)}
                                onPaste={(e) => handleOtpPaste(e, index)}
                                className="w-12 h-14 text-center text-lg font-semibold rounded-xl border border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                            />
                        ))}
                    </Box>

                    <Typography textSize="text-xs" className="text-gray-500 text-center mb-6">
                        {canResend ? (
                            <Button
                                onClick={sendOtp}
                                className="underline text-blue-600 hover:text-blue-800"
                                style={{ background: 'transparent', padding: 0, minWidth: 0 }}>
                                Resend OTP
                            </Button>
                        ) : (
                            `Resend code in ${resendTimer}s`
                        )}
                    </Typography>

                    <Box className="flex items-center justify-between gap-3">
                        <Button
                            onClick={handleClose}
                            className="h-12 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 w-full">
                            Cancel
                        </Button>
                        <Button
                            onClick={deleteAcc}
                            disabled={!isValidOtp}
                            className="h-12 rounded-xl font-semibold w-full"
                            style={{
                                backgroundColor: isValidOtp ? '#dc2626' : '#E5E7EB',
                                color: isValidOtp ? 'white' : '#9CA3AF',
                                cursor: isValidOtp ? 'pointer' : 'not-allowed',
                            }}>
                            Delete Permanently
                        </Button>
                    </Box>
                </Box>
            </DialogModal>
        </Box>
    );
}
