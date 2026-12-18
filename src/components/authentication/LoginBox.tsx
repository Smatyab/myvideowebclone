"use client";
import { IAuthElementProps } from "@/components/authentication/AuthButton";
import { useAuth } from "@/components/authentication/AuthContext";
import LoginPlatform from "@/components/authentication/LoginPlatform";
import Password from "@/components/authentication/Password";
import { handleLogout } from "@/components/authentication/utils";
import SessionManager from "@/components/sessionManagement/SessionManager";
import { ALink,Box,Button,Span,TextField,Typography } from "@/components/ui-elements";
import { ISessionData } from "@/interface/iUser";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import React,{ useState } from "react";
import toast from "react-hot-toast";

interface Props {
    forgot?: boolean;
    setForgot?: React.Dispatch<React.SetStateAction<boolean>>;
    state?: IAuthElementProps;
    setState?: React.Dispatch<React.SetStateAction<IAuthElementProps>>;
    setIsLoggedIn?: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function LoginBox(props: Props) {
    const router = useRouter();
    const { loginWithEmail } = useAuth();
    const [emailPassword, setEmailPassword] = useState<{
        email: string;
        password: string;
    }>({
        email: "",
        password: "",
    });
    const [showSessionModal, setShowSessionModal] = useState<boolean>(false);
    const [sessionData, setSessionData] = useState<ISessionData | null>(null);
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [googleBusy, setGoogleBusy] = useState(false);
    const authBusy = isLoggingIn || googleBusy;

    async function signIn(): Promise<void> {
        if (!emailPassword.email || !emailPassword.password) {
            toast.error("Please fill out all required fields.");
            return;
        }
        if (authBusy) return;
        setIsLoggingIn(true);
        const result = await loginWithEmail(
            emailPassword.email,
            emailPassword.password,
        );
        if (result.success) {
            postLoginHandler();
        } else {
            if (result.statusCode === 401) {
                setSessionData({
                    current_sessions: result.current_sessions ?? [],
                    device_limit: result.device_limit ?? 0,
                });
                setShowSessionModal(true);
            }
            setIsLoggingIn(false);
        }
    }

    /** Brief delay after success toast, then close modal / reload. */
    function postLoginHandler(): void {
        setTimeout((): void => {
            setIsLoggingIn(false);
            setGoogleBusy(false);
            if (props.state && !props.state.isReload) {
                if (props.setIsLoggedIn) props.setIsLoggedIn(true);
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
        }, 280);
    }

    const handleSessionModalClose = () => {
        setShowSessionModal(false);
        setSessionData(null);
    };

    const handleDeviceLogout = async (deviceIdToRemove: string): Promise<void> => {
        handleLogout(emailPassword.email, false, deviceIdToRemove, () => {
            signIn();
            handleSessionModalClose();
        });
    };

    const handleLogoutAllAndLogin = async (): Promise<void> => {
        handleLogout(emailPassword.email, true, "", () => {
            signIn();
            handleSessionModalClose();
        });
    };
    return (
        <Box className={"rounded-2xl bg-white"}>
            <>
                <Box
                    className="flex flex-row items-center justify-center"
                    style={{
                        padding: "35px 30px 5px",
                    }}
                >
                    <Typography variant={"h2"} className={"text-center"}>
                        {"Welcome Back to Myvideoinvites!"}
                    </Typography>
                </Box>

                <Box className={"px-[30px] py-[20px]"}>
                    <Typography style={{ color: "#1C3048", textAlign: "center" }}>
                        It sure is great to see you again.
                    </Typography>

                    <LoginPlatform
                        onGoogleSuccess={postLoginHandler}
                        googleBusy={googleBusy}
                        setGoogleBusy={setGoogleBusy}
                    />

                    <Box className="flex items-center justify-between">
                        <Box className="w-[45%] h-[1px] bg-[#ABB2C7]"></Box>
                        <Typography className="text-black">or</Typography>
                        <Box className="w-[45%] h-[1px] bg-[#ABB2C7]"></Box>
                    </Box>

                    <form
                        onSubmit={(e: React.FormEvent<HTMLFormElement>): void => {
                            e.preventDefault();
                            signIn();
                        }}
                    >
                        <Box className="flex flex-col gap-4 my-5">
                            <TextField
                                labelVal={"Email"}
                                inputProps={{
                                    autoComplete: "email",
                                    disabled: authBusy,
                                    className: "w-full rounded-[10px] h-[50px] px-[14px]",
                                    value: emailPassword.email,
                                    onChange: (e: React.ChangeEvent<HTMLInputElement>): void => {
                                        setEmailPassword({
                                            ...emailPassword,
                                            email: e.target.value,
                                        });
                                    },
                                }}
                            />

                            <Password
                                label={"Password"}
                                value={emailPassword.password}
                                inputProps={{ disabled: authBusy }}
                                setValue={(value: string): void => {
                                    setEmailPassword({
                                        ...emailPassword,
                                        password: value,
                                    });
                                }}
                            />
                            <Button type="submit" className="hidden" aria-hidden="true" tabIndex={-1} />
                        </Box>
                    </form>

                    <Typography
                        textSize={"text-[14px] max-2sm:text-[13px]"}
                        className={`text-[#5961F8] mb-4 ${authBusy ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
                        onClick={(): void => {
                            if (authBusy) return;
                            if (props.setForgot) props.setForgot(true);
                            if (props.state && props.setState)
                                props.setState({
                                    ...props.state,
                                    forgot: true,
                                });
                        }}
                    >
                        Forgot your Password?
                    </Typography>

                    <Button
                        style={{
                            textTransform: "none",
                            fontSize: "14px",
                            fontWeight: "600",
                            color: "white",
                            whiteSpace: "nowrap",
                            width: "100%",
                            borderRadius: "10px",
                            padding: "12px 10px",
                        }}
                        className={`bg_linear flex items-center justify-center gap-2 min-h-[48px] border-0 transition-opacity ${authBusy ? "opacity-90 cursor-wait" : ""}`}
                        disabled={authBusy}
                        onClick={signIn}
                    >
                        {isLoggingIn ? (
                            <>
                                <Loader2 className="h-[18px] w-[18px] animate-spin shrink-0" aria-hidden />
                                <span>Logging in…</span>
                            </>
                        ) : googleBusy ? (
                            <>
                                <Loader2 className="h-[18px] w-[18px] animate-spin shrink-0 opacity-90" aria-hidden />
                                <span>Please wait…</span>
                            </>
                        ) : (
                            "Log in"
                        )}
                    </Button>

                    <Typography textSize={"max-2sm:text-[13px]"} className="text-black text-center my-2">
                        New to Myvideoinvites?
                        <ALink
                            href={"/signup"}
                            rel="nofollow"
                            enableLegacy={false}
                            onClick={(e): void => {
                                e.preventDefault();
                                e.stopPropagation();
                                if (props.setState) {
                                    props.setState({
                                        openModal: true,
                                        forgot: false,
                                        openLogin: false,
                                        openSignUp: true,
                                    });
                                } else {
                                    router.push("/signup");
                                }
                            }}
                        >
                            <Span className="text-[#5961F8] cursor-pointer">
                                {" Create an account"}
                            </Span>
                        </ALink>
                    </Typography>
                </Box>
            </>
            {showSessionModal && sessionData && (
                <SessionManager
                    showPopup={showSessionModal}
                    sessionData={sessionData}
                    onClose={handleSessionModalClose}
                    onDeviceLogout={handleDeviceLogout}
                    onLogoutAll={handleLogoutAllAndLogin}
                />
            )}
        </Box>
    );
}
