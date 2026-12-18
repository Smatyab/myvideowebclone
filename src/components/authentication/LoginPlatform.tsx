"use client";

import React, { useState } from "react";
import { Box } from "@/components/ui-elements";
import toast from "react-hot-toast";
import SessionManager from "../sessionManagement/SessionManager";
import { ISessionData } from "@/interface/iUser";
import { useAuth } from "@/components/authentication/AuthContext";
import { GoogleLogin, CredentialResponse, GoogleOAuthProvider } from "@react-oauth/google";


type BusySetter = React.Dispatch<React.SetStateAction<boolean>>;

interface LoginPlatformProps {
    onGoogleSuccess: () => void;
    googleBusy?: boolean;
    setGoogleBusy?: BusySetter;
}

export default function LoginPlatform({
    onGoogleSuccess,
    googleBusy: googleBusyProp,
    setGoogleBusy: setGoogleBusyProp,
}: LoginPlatformProps) {
    const { loginWithGoogle } = useAuth();
    const [showSessionModal, setShowSessionModal] = useState<boolean>(false);
    const [sessionData, setSessionData] = useState<ISessionData | null>(null);
    const [localGoogleBusy, setLocalGoogleBusy] = useState(false);

    const controlled =
        typeof googleBusyProp === "boolean" && setGoogleBusyProp !== undefined;
    const googleBusy = controlled ? googleBusyProp : localGoogleBusy;
    const setGoogleBusy = controlled ? setGoogleBusyProp! : setLocalGoogleBusy;

    const handleSuccess = async (credentialResponse: CredentialResponse) => {
        if (!credentialResponse.credential) {
            toast.error("Google login failed");
            return;
        }
        setGoogleBusy(true);
        try {
            const result = await loginWithGoogle(credentialResponse.credential);
            if (result.success) {
                onGoogleSuccess();
                if (!controlled) {
                    setGoogleBusy(false);
                }
                return;
            }
            if (result.statusCode === 401) {
                setSessionData({
                    current_sessions: result.current_sessions ?? [],
                    device_limit: result.device_limit ?? 0,
                });
                setShowSessionModal(true);
            }
            setGoogleBusy(false);
        } catch (error) {
            toast.error("Something went wrong");
            setGoogleBusy(false);
        }
    };

    const handleSessionModalClose = (): void => {
        setShowSessionModal(false);
        setSessionData(null);
    };

    const handleDeviceLogout = async (_deviceIdToRemove: string): Promise<void> => { };

    const handleLogoutAllAndLogin = async (): Promise<void> => { };

    return (
        <>
            <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ""}>
                <Box className="flex flex-col gap-4 my-5">
                    <Box className="w-full flex justify-center">
                        <GoogleLogin
                            onSuccess={handleSuccess}
                            onError={() => {
                                toast.error("Google Sign-In was unsuccessful. Please try again.");
                            }}
                            useOneTap={false}
                        />
                    </Box>
                </Box>
                {showSessionModal && sessionData && (
                    <SessionManager
                        showPopup={showSessionModal}
                        sessionData={sessionData}
                        onClose={handleSessionModalClose}
                        onDeviceLogout={handleDeviceLogout}
                        onLogoutAll={handleLogoutAllAndLogin}
                    />
                )}
            </GoogleOAuthProvider>
        </>
    );
}
