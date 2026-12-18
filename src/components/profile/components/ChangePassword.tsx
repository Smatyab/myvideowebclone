"use client"
import React, { useState, useRef, useEffect } from "react";
import { Box, Button, Typography, Input } from "@/components/ui-elements";
import DialogModal from "@/components/modals/DialogModal";
import { IUserBase } from "@/interface/iUser";
import api from "@/services/api";
import toast from "react-hot-toast";
import { Lock, Eye, EyeOff, Loader2, Pencil } from "lucide-react";

interface ChangePasswordProps {
    userBase: IUserBase;
    className?: string;
}

export default function ChangePassword({ userBase, className }: ChangePasswordProps) {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const [currentPassword, setCurrentPassword] = useState<string>("");
    const [newPassword, setNewPassword] = useState<string>("");
    const [confirmNewPassword, setConfirmNewPassword] = useState<string>("");

    const [showCurrentPassword, setShowCurrentPassword] = useState<boolean>(false);
    const [showNewPassword, setShowNewPassword] = useState<boolean>(false);
    const [showConfirmNewPassword, setShowConfirmNewPassword] = useState<boolean>(false);

    const [isUpdatingPassword, setIsUpdatingPassword] = useState<boolean>(false);

    const handleCloseNew = (): void => {
        setIsOpen(false);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmNewPassword("");
        setShowCurrentPassword(false);
        setShowNewPassword(false);
        setShowConfirmNewPassword(false);
    };

    const handleUpdatePassword = async (e?: React.FormEvent): Promise<void> => {
        if (e) e.preventDefault();

        if (!currentPassword || !newPassword || !confirmNewPassword) {
            toast.error("All fields are required");
            return;
        }

        if (newPassword.length < 6) {
            toast.error("New password must be at least 6 characters");
            return;
        }

        if (newPassword !== confirmNewPassword) {
            toast.error("Passwords do not match");
            return;
        }

        setIsUpdatingPassword(true);
        api.changePassword({
            old_password: currentPassword,
            new_password: newPassword
        })
            .then((res): void => {
                if (res.success) {
                    toast.success(res.msg || "Password updated successfully");
                    handleCloseNew();
                } else {
                    toast.error(res.msg || "Failed to update password");
                }
            })
            .catch((): void => {
                toast.error("Something went wrong. Please try again");
            })
            .finally(() => {
                setIsUpdatingPassword(false);
            });
    };

    return (
        <>
            <Button
                onClick={() => setIsOpen(true)}
                className={className || "group relative inline-flex items-center justify-center gap-2 h-11 min-w-30 px-5 rounded-2xl border border-rose-200/80 bg-linear-to-br from-rose-50 via-white to-pink-50 text-rose-600 font-semibold text-sm shadow-sm shadow-rose-100/60 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-rose-300 hover:shadow-md hover:shadow-rose-200/50 hover:bg-rose-100 active:scale-[0.96]"}
            >
                <Pencil className="h-4 w-4" />
                Change
            </Button>

            <DialogModal open={isOpen} onClose={handleCloseNew}>
                <Box className="rounded-3xl bg-white w-104 sm:w-md max-w-full overflow-hidden shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-300">
                    <Box className="bg_linear px-6 py-5 flex items-center justify-between">
                        <Box className="flex items-center gap-4">
                            <Box className="w-11 h-11 rounded-2xl border border-white/30 bg-white/20 flex items-center justify-center shadow-inner">
                                <Lock className="w-5 h-5 text-white" />
                            </Box>
                            <Box className="flex flex-col text-left">
                                <Typography textSize="text-white/80 text-[12px]" className=" font-bold uppercase tracking-wider leading-none mb-1">Security</Typography>
                                <Typography textSize="text-white text-lg font-extrabold" className=" leading-none">Change Password</Typography>
                            </Box>
                        </Box>
                        {/* <Button
                            type="button"
                            onClick={handleCloseNew}
                            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all outline-none border-none cursor-pointer"
                        >
                            <X className="w-4 h-4" />
                        </Button> */}
                    </Box>

                    <Box className="p-6 sm:p-6 flex flex-col gap-3 bg-white">
                        <Box className="relative w-full">
                            <Input
                                type={showCurrentPassword ? "text" : "password"}
                                placeholder="Enter Current Password"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                className="w-full h-13 pl-5 pr-12 rounded-xl border border-gray-300 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition-all text-[15px] text-gray-800 bg-white placeholder-gray-400 font-medium"
                            />
                            <Button
                                type="button"
                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors border-none bg-transparent cursor-pointer"
                            >
                                {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </Button>
                        </Box>

                        {/* Field 2: New Password */}
                        <Box className="relative w-full">
                            <Input
                                type={showNewPassword ? "text" : "password"}
                                placeholder="Enter New Password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="w-full h-13 pl-5 pr-12 rounded-xl border border-gray-300 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition-all text-[15px] text-gray-800 bg-white placeholder-gray-400 font-medium"
                            />
                            <Button
                                type="button"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors border-none bg-transparent cursor-pointer"
                            >
                                {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </Button>
                        </Box>

                        <Box className="relative w-full">
                            <Input
                                type={showConfirmNewPassword ? "text" : "password"}
                                placeholder="Confirm New Password"
                                value={confirmNewPassword}
                                onChange={(e) => setConfirmNewPassword(e.target.value)}
                                className="w-full h-13 pl-5 pr-12 rounded-xl border border-gray-300 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition-all text-[15px] text-gray-800 bg-white placeholder-gray-400 font-medium"
                            />
                            <Button
                                type="button"
                                onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors border-none bg-transparent cursor-pointer"
                            >
                                {showConfirmNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </Button>
                        </Box>


                        <Box className="flex gap-4 mt-2">
                            <Button
                                type="button"
                                onClick={handleCloseNew}
                                className="flex-1 h-12 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-bold text-[15px] transition-all duration-200 outline-none cursor-pointer"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={() => handleUpdatePassword()}
                                disabled={isUpdatingPassword || !currentPassword || !newPassword || !confirmNewPassword}
                                className="flex-1 h-12 rounded-xl text-white font-bold text-[15px] bg_linear hover:opacity-95 active:scale-[0.98] transition-all duration-200 outline-none flex items-center justify-center gap-2 shadow-md disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer border-none"
                            >
                                {isUpdatingPassword ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Updating...
                                    </>
                                ) : (
                                    "Update Password"
                                )}
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </DialogModal>

            {/*
            ========================================================================
            ORIGINAL COMMENTED CODE (FOR REFERENCE)
            ========================================================================
            
            const [step, setStep] = useState<"init" | "otp" | "success">("init");

            // Form inputs
            const [otpVal, setOtpVal] = useState<string>("");
            const [password, setPassword] = useState<string>("");
            const [confirmPassword, setConfirmPassword] = useState<string>("");

            // Visibility toggles
            const [showPassword, setShowPassword] = useState<boolean>(false);
            const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);

            // OTP states
            const [otpResponse, setOtpResponse] = useState<number | null>(null);
            const [canResend, setCanResend] = useState<boolean>(false);
            const [resendTimer, setResendTimer] = useState<number>(30);
            const [isSendingOtp, setIsSendingOtp] = useState<boolean>(false);
            const [isUpdating, setIsUpdating] = useState<boolean>(false);

            const timerRef = useRef<number | null>(null);
            const otpInputsRef = useRef<Array<HTMLInputElement | null>>([]);

            const otpLength = otpResponse ?? 6;
            const isValidOtp = otpResponse !== null && otpVal.length === otpResponse && /^\d+$/.test(otpVal);

            // Clear active timer
            const clearTimer = (): void => {
                if (timerRef.current !== null) {
                    window.clearInterval(timerRef.current);
                    timerRef.current = null;
                }
            };

            useEffect(() => {
                return () => clearTimer();
            }, []);

            const handleClose = (): void => {
                setIsOpen(false);
                setTimeout(() => {
                    setStep("init");
                    setOtpVal("");
                    setPassword("");
                    setConfirmPassword("");
                    setShowPassword(false);
                    setShowConfirmPassword(false);
                    setOtpResponse(null);
                    setCanResend(false);
                    setResendTimer(30);
                    clearTimer();
                }, 300);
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

            const sendOtp = async (): Promise<void> => {
                if (!userBase?.user?.email) {
                    toast.error("User email not found");
                    return;
                }

                setIsSendingOtp(true);
                api.sentOtp({ type: "forgot_pass", email: userBase.user.email })
                    .then((res): void => {
                        if (res.success) {
                            toast.success(res.msg);
                            setOtpResponse(res.length || 6);
                            setOtpVal("");
                            setStep("otp");
                            startTimer();
                            // Focus first OTP field
                            setTimeout(() => {
                                otpInputsRef.current[0]?.focus();
                            }, 100);
                        } else {
                            toast.error(res.msg);
                        }
                    })
                    .catch((): void => {
                        toast.error("Something went wrong while sending code");
                    })
                    .finally(() => {
                        setIsSendingOtp(false);
                    });
            };

            const updatePassword = async (): Promise<void> => {
                if (!isValidOtp) {
                    toast.error(`Please enter a valid ${otpLength}-digit code`);
                    return;
                }

                if (!password || !confirmPassword) {
                    toast.error("All fields are required");
                    return;
                }

                if (password.length < 6) {
                    toast.error("New password must be at least 6 characters");
                    return;
                }

                if (password !== confirmPassword) {
                    toast.error("Passwords do not match");
                    return;
                }

                setIsUpdating(true);
                api.resetPass({
                    otp: otpVal,
                    email: userBase.user.email,
                    password: confirmPassword,
                })
                    .then((res): void => {
                        if (res.success) {
                            toast.success(res.msg);
                            setStep("success");
                            // Auto-close modal after 2.5 seconds
                            setTimeout(() => {
                                handleClose();
                            }, 2500);
                        } else {
                            toast.error(res.msg);
                        }
                    })
                    .catch((): void => {
                        toast.error("Something went wrong. Please try again");
                    })
                    .finally(() => {
                        setIsUpdating(false);
                    });
            };

            const updateOtpValue = (value: string, index: number): void => {
                const digits = value.replace(/\D/g, "").slice(0, 1);
                const otpArray = otpVal.padEnd(otpLength, "").split("");
                otpArray[index] = digits;
                const newVal = otpArray.join("").slice(0, otpLength);
                setOtpVal(newVal);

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
                const otpArray = otpVal.padEnd(otpLength, "").split("");

                for (let i = 0; i < pasted.length; i += 1) {
                    otpArray[index + i] = pasted[i];
                }

                const newVal = otpArray.join("").slice(0, otpLength);
                setOtpVal(newVal);

                const nextIndex = Math.min(index + pasted.length, otpLength - 1);
                setTimeout(() => {
                    otpInputsRef.current[nextIndex]?.focus();
                }, 0);
            };

            const handleBackspace = (e: React.KeyboardEvent<HTMLInputElement>, index: number): void => {
                if (e.key !== "Backspace") return;

                const otpArray = otpVal.padEnd(otpLength, "").split("");
                otpArray[index] = "";
                setOtpVal(otpArray.join("").slice(0, otpLength));

                if (index > 0) {
                    setTimeout(() => {
                        otpInputsRef.current[index - 1]?.focus();
                    }, 0);
                }
            };
            
            */}
        </>
    );
}
