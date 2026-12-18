"use client";

import React, { useState } from "react";
import { ALink, Box, Button, Input, Label, Span, TextField, Typography } from "@/components/ui-elements";
import LoginPlatform from "@/components/authentication/LoginPlatform";
import Password from "@/components/authentication/Password";
import { useRouter, useSearchParams } from "next/navigation";
import { IAuthElementProps } from "@/components/authentication/AuthButton";
import toast from "react-hot-toast";
import api from "@/services/api";
import { useAuth } from "@/components/authentication/AuthContext";
import { Loader2 } from "lucide-react";

interface Props {
    state?: IAuthElementProps
    setState?: React.Dispatch<React.SetStateAction<IAuthElementProps>>
    setIsLoggedIn?: React.Dispatch<React.SetStateAction<boolean>>
}

interface CreateAccount {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export default function SignupBox(props: Props) {
    const { signupWithEmail } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();
    const utm_source = searchParams?.get("utm_source") || "";
    const utm_medium = searchParams?.get("utm_medium") || "";
    const [agree, setAgree] = useState<boolean>(false);
    const [otpSent, setOtpSent] = useState<boolean>(false);
    const [canResend, setCanResend] = useState<boolean>(false);
    const [otpResponse, setOtpResponse] = useState<number | null>(null);
    const [resendTimer, setResendTimer] = useState<number>(30);
    const [createAccount, setCreateAccount] = useState<CreateAccount>({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [passwordTouched, setPasswordTouched] = useState<boolean>(false);
    const [confirmPasswordTouched, setConfirmPasswordTouched] = useState<boolean>(false);
    const [otpVal, setOtpVal] = useState<string>("");
    const [isSendingOtp, setIsSendingOtp] = useState<boolean>(false);
    const [isSigningUp, setIsSigningUp] = useState<boolean>(false);
    const isValidOpt: boolean = otpVal.length === otpResponse && /^\d+$/.test(otpVal);

    function validatePasswords(): boolean {
        if (createAccount.password.length < 6 || createAccount.confirmPassword.length < 6) {
            setPasswordTouched(true);
            setConfirmPasswordTouched(true);
            toast.error("Password must be at least 6 characters.");
            return false;
        }

        return true;
    }

    function sendOtp(): void {

        if (!validatePasswords()) {
            return;
        }

        if (!createAccount.name || !createAccount.email || !createAccount.password || !createAccount.confirmPassword) {
            toast.error("Please fill out all required fields.");
            return;
        }

        if (createAccount?.password !== createAccount?.confirmPassword) {
            toast.error("Confirm password not match password");
            return;
        }

        setIsSendingOtp(true);

        api.sentOtp({ type: "account_create", email: createAccount.email }).
            then((res): void => {
                if (res.success) {
                    toast.success(res.msg);
                    setOtpResponse(res.length);
                    setOtpSent(true);
                    setCanResend(false);
                    setResendTimer(30);
                    let counter = 30;
                    const interval = setInterval(() => {
                        counter--;
                        setResendTimer(counter);
                        if (counter <= 0) {
                            clearInterval(interval);
                            setCanResend(true);
                        }
                    }, 1000);
                }
                else {
                    toast.error(res.msg);

                }
            }).catch((error): void => {
                toast.error("Something went wrong");
            }).finally(() => {
                setIsSendingOtp(false);
            });
    }

    function handleSignIn(): void {

        if (!validatePasswords()) {
            return;
        }

        if (!isValidOpt) {
            toast.error(`OTP must be ${otpResponse} digits.`);
            return;
        }

        if (!createAccount.name || !createAccount.email || !createAccount.password || !createAccount.confirmPassword || !otpVal) {
            toast.error("Please fill out all required fields.");
            return;
        }

        if (createAccount?.password !== createAccount?.confirmPassword) {
            toast.error("Confirm password not match password");
            return;
        }

        if (!agree) {
            toast.error("Please agree to Myvideoinvites Term and Condition");
            return;
        }

        setIsSigningUp(true);

        signupWithEmail(
            createAccount.name,
            createAccount.email,
            createAccount.confirmPassword,
            otpVal,
            utm_medium,
            utm_source,
        ).then((result): void => {
            if (result.success) {
                setTimeout((): void => {
                    window.location.reload();
                }, 100);
            }
        }).finally(() => {
            setIsSigningUp(false);
        });
    }


    return (
        <Box className={'rounded-2xl bg-white'}>
            <Box className="flex flex-row items-center justify-center"
                style={{
                    padding: "35px 30px 5px ",
                }}>
                <Typography variant={'h2'} className={'text-center'}>
                    {"Create an Account"}
                </Typography>
            </Box>
            <Box className={'px-[30px] py-[20px]'}>
                <Typography
                    style={{ color: "#1C3048", textAlign: "center" }}>
                    Sign up now and start your journey with Myvideoinvites (it's free)!
                </Typography>

                <LoginPlatform onGoogleSuccess={() => {
                    if (props.state && !props.state.isReload) {
                        if (props.setIsLoggedIn) props.setIsLoggedIn(true)
                        if (props.setState) {
                            props.setState({
                                openModal: false,
                                forgot: false,
                                openLogin: false,
                                openSignUp: false,
                                isReload: false,
                            });
                        }
                    } else {
                        window.location.reload();
                    }
                }} />

                <Box className="flex items-center justify-between">
                    <Box className="w-[45%] h-[1px] bg-[#ABB2C7]"></Box>
                    <Typography className="text-black">or</Typography>
                    <Box className="w-[45%] h-[1px] bg-[#ABB2C7]"></Box>
                </Box>

                <form>
                    <Box className="flex flex-col gap-4 my-5">

                        <TextField
                            labelVal={'Name'}
                            inputProps={{
                                autoComplete: 'name',
                                className: 'w-full rounded-[10px] h-[50px] px-[14px]',
                                value: createAccount.name,
                                onChange: ((e: React.ChangeEvent<HTMLInputElement>): void => {
                                    setCreateAccount({
                                        ...createAccount,
                                        name: e.target.value,
                                    })
                                })
                            }} />


                        <TextField
                            labelVal={'Email'}
                            inputProps={{
                                autoComplete: 'email',
                                className: 'w-full rounded-[10px] h-[50px] px-[14px]',
                                value: createAccount.email,
                                onChange: ((e: React.ChangeEvent<HTMLInputElement>): void => {
                                    setCreateAccount({
                                        ...createAccount,
                                        email: e.target.value,
                                    })
                                })
                            }}
                        />

                        <Password
                            label={'Password'}
                            value={createAccount.password}
                            setValue={(value: string): void => {
                                setPasswordTouched(true);
                                setCreateAccount({
                                    ...createAccount,
                                    password: value,
                                })
                            }}
                            showValidationError={passwordTouched}
                            inputProps={{
                                autoComplete: 'new-password',
                                name: 'signup-password',
                                id: 'signup-password',
                            }} />

                        <Password
                            label={'Confirm Password'}
                            value={createAccount.confirmPassword}
                            setValue={(value: string): void => {
                                setConfirmPasswordTouched(true);
                                setCreateAccount({
                                    ...createAccount,
                                    confirmPassword: value,
                                })
                            }}
                            showValidationError={confirmPasswordTouched}
                            inputProps={{
                                autoComplete: 'new-password',
                                name: 'signup-confirm-password',
                                id: 'signup-confirm-password',
                            }} />
                        {otpSent && otpResponse &&
                            <Box>
                                {otpVal && !isValidOpt && (
                                    <Typography textSize="text-[14px]" className="text-red-500 mb-3">OTP must be {otpResponse} digits.</Typography>
                                )}

                                <TextField
                                    labelVal={'Enter Otp'}
                                    inputProps={{
                                        autoComplete: 'one-time-code',
                                        inputMode: 'numeric',
                                        pattern: '[0-9]*',
                                        className: 'w-full rounded-[10px] h-[50px] px-[14px]',
                                        value: otpVal,
                                        onChange: ((e: React.ChangeEvent<HTMLInputElement>): void => {
                                            const sanitized = e.target.value.replace(/\D/g, "");
                                            if (otpResponse && sanitized.length > otpResponse) return;
                                            setOtpVal(sanitized);
                                        }),
                                        onPaste: ((e: React.ClipboardEvent<HTMLInputElement>): void => {
                                            const pasteValue = e.clipboardData.getData('text');
                                            const sanitized = pasteValue.replace(/\D/g, "");
                                            if (!otpResponse) return;
                                            setOtpVal(sanitized.slice(0, otpResponse));
                                            e.preventDefault();
                                        })
                                    }}
                                />
                            </Box>
                        }
                    </Box>
                </form>

                <Box className="flex items-start mb-6">
                    <Box className="flex items-center h-5">
                        <Input
                            id="remember"
                            type="checkbox"
                            checked={agree}
                            className="w-4 h-4 border border-gray-300 rounded bg-gray-50 text-[15px]"
                            onChange={() => setAgree(!agree)} />
                    </Box>

                    <Label className="ml-2 text-sm font-medium text-gray-900  max-2sm:text-[12px]">
                        I agree to Myvideoinvites
                        <Span className="text-[#5961F8] cursor-pointer">
                            {" "}
                            <ALink
                                href={"/terms-conditions"}
                                target="_blank">
                                Terms of Service
                            </ALink>{" "}
                        </Span>
                        and
                        <Span className="text-[#5961F8] cursor-pointer">
                            {" "}
                            <ALink
                                href={"/privacy-policy"}
                                target="_blank">
                                Privacy policy
                            </ALink>
                        </Span>
                    </Label>
                </Box>


                {otpSent && !canResend &&
                    <Typography textSize="text-[14px]" className="text-[#888]">
                        Resend OTP in {resendTimer} sec
                    </Typography>
                }
                <Box className="flex justify-center items-center gap-2">
                    {otpSent &&
                        <Button
                            style={{
                                textTransform: "unset",
                                fontSize: "14px",
                                fontWeight: "400",
                                color: "white",
                                whiteSpace: "nowrap",
                                width: "100%",
                                borderRadius: "8px",
                                padding: "12px 10px",
                                opacity: canResend ? 1 : 0.5,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                            className="bg_linear"
                            disabled={!canResend || isSendingOtp}
                            onClick={sendOtp}>
                            {isSendingOtp ? (
                                <>
                                    <Loader2 className="animate-spin" size={16} style={{ marginRight: "8px" }} />
                                    Sending...
                                </>
                            ) : (
                                "Reset Otp"
                            )}
                        </Button>
                    }
                    <Button
                        style={{
                            textTransform: "unset",
                            fontSize: "14px",
                            fontWeight: "400",
                            color: "white",
                            whiteSpace: "nowrap",
                            opacity: "1",
                            width: "100%",
                            borderRadius: "8px",
                            padding: "12px 10px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                        className="bg_linear"
                        disabled={isSendingOtp || isSigningUp}
                        onClick={otpSent ? handleSignIn : sendOtp}>
                        {isSendingOtp ? (
                            <>
                                <Loader2 className="animate-spin" size={16} style={{ marginRight: "8px" }} />
                                Sending OTP...
                            </>
                        ) : isSigningUp ? (
                            <>
                                <Loader2 className="animate-spin" size={16} style={{ marginRight: "8px" }} />
                                Signing Up...
                            </>
                        ) : otpSent ? (
                            "Sign Up"
                        ) : (
                            "Send Otp"
                        )}
                    </Button>
                </Box>
                <Typography textSize={"max-2sm:text-[13px]"} className="text-black text-center my-2">
                    Already have an account?
                    <ALink href={'/login'} rel="nofollow" enableLegacy={false}
                        onClick={(e): void => {
                            e.preventDefault();
                            e.stopPropagation();
                            if (props.setState) {
                                props.setState({
                                    openModal: true,
                                    forgot: false,
                                    openLogin: true,
                                    openSignUp: false
                                });
                            } else {
                                router.push("/login");
                            }
                        }}>
                        <Span className="text-[#5961F8] cursor-pointer">
                            {" Log in"}
                        </Span>
                    </ALink>
                </Typography>
            </Box>
        </Box>
    );
}




