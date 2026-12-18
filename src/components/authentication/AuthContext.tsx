"use client";

import React, {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";
import api from "@/services/api";
import {
    IActiveSessions,
    IPurchaseHistory,
    IUser,
    IUserBase,
} from "@/interface/iUser";
import {
    getCookieValWithoutDec,
    removeCookie,
    setCookieValWithoutEnc,
} from "@/utils/auth-datas";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setPurHistory, setUserInfo } from "@/redux/reducer/actionDataReducer";
import { FacebookEvent, facebookEvent } from "@/components/seo-meta/AddFbEvent";

export type AuthFlowResult = {
    success: boolean;
    msg?: string;
    statusCode?: number;
    current_sessions?: IActiveSessions[];
    device_limit?: number;
};

interface AuthContextType {
    user: IUser | null;
    userPurchases: IPurchaseHistory[];
    userLoading: boolean;
    loginWithGoogle: (token: string) => Promise<AuthFlowResult>;
    loginWithEmail: (email: string, pass: string) => Promise<AuthFlowResult>;
    signupWithEmail: (
        name: string,
        email: string,
        password: string,
        otp: string,
        utm_medium?: string,
        utm_source?: string,
    ) => Promise<AuthFlowResult>;
    checkAuth: (showLoader?: boolean) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    userPurchases: [],
    userLoading: true,
    loginWithGoogle: async () => ({ success: false }),
    loginWithEmail: async () => ({
        success: false,
        msg: "Something went wrong.",
    }),
    signupWithEmail: async () => ({
        success: false,
        msg: "Something went wrong.",
    }),
    checkAuth: async () => false,
});

function applySessionCookies(session?: IUserBase["session"]): void {
    if (!session) {
        return;
    }
    const entries = Object.entries(session);
    entries.forEach(([key, value]) => {
        if (value) {
            setCookieValWithoutEnc(key, value, true);
        }
    });
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const dispatch = useDispatch();
    const firstCalled = useRef<boolean>(false);
    const [user, setUser] = useState<IUser | null>(null);
    const [userPurchases, setUserPurchases] = useState<IPurchaseHistory[]>([]);
    const [loading, setLoading] = useState(true);

    const syncFromUserBase = useCallback(
        (userData: IUserBase) => {
            setUser(userData.user);
            setUserPurchases(userData.purHistory);
            applySessionCookies(userData.session);
            dispatch(setUserInfo(userData));
            dispatch(setPurHistory(userData.purHistory));

            try {
                const guestIds: string[] = JSON.parse(localStorage.getItem("guest_temp_favourites") || "[]");
                if (guestIds.length > 0) {
                    api.toggleFavourite({ id: guestIds, is_temp_id: true })
                        .then((res) => {
                            if (res && res.success) localStorage.removeItem("guest_temp_favourites");
                        })
                        .catch(() => {});
                }
            } catch {}
        },
        [dispatch],
    );

    const inFlightCheckAuth = useRef<Promise<boolean> | null>(null);

    const checkAuth = async (showLoader?: boolean): Promise<boolean> => {
        if (inFlightCheckAuth.current) {
            return inFlightCheckAuth.current;
        }

        const runCheck = async (): Promise<boolean> => {
            let hasUser = false;
            try {
                if (showLoader) setLoading(true);
                const userData = await api.getUser();
                if (userData.success) {
                    syncFromUserBase(userData);
                    hasUser = true;
                } else {
                    removeCookie("nsdf");
                    removeCookie("dvi");
                }
            } catch {
                removeCookie("nsdf");
                removeCookie("dvi");
            } finally {
                if (showLoader) setLoading(false);
                inFlightCheckAuth.current = null;
            }

            return hasUser;
        };

        inFlightCheckAuth.current = runCheck();
        return inFlightCheckAuth.current;
    };

    useEffect(() => {
        if (firstCalled.current) return;
        firstCalled.current = true;

        const nsdf = getCookieValWithoutDec("nsdf");
        const dvi = getCookieValWithoutDec("dvi");

        if (!nsdf && !dvi) {
            return;
        }

        checkAuth(true);
    }, []);

    const loginWithGoogle = async (token: string): Promise<AuthFlowResult> => {
        let signedIn = false;
        try {
            const userData = await api.googleSignIn({ token });
            if (userData.success) {
                syncFromUserBase(userData);
                if (userData.user_details) {
                    toast.success("Success Login");
                    facebookEvent(FacebookEvent.COMPLETE_REGISTRATION, {
                        content_name: "User Registration",
                        method: "Google",
                    });
                } else {
                    toast.error("Authentication failed");
                }
                signedIn = true;
                return { success: true };
            }

            if (userData.statusCode === 401) {
                toast.error(userData.msg);
                return {
                    success: false,
                    msg: userData.msg,
                    statusCode: 401,
                    current_sessions: userData.current_sessions,
                    device_limit: userData.device_limit,
                };
            }

            const errorMsg =
                userData?.msg || "Login failed. Please try again.";
            toast.error(errorMsg);
            return { success: false, msg: errorMsg };
        } catch (error: unknown) {
            const err = error as { code?: string };
            if (!signedIn && err.code !== "auth/popup-closed-by-user") {
                toast.error("Something went wrong.");
            }
            return { success: false, msg: "Something went wrong." };
        }
    };

    const loginWithEmail = async (
        email: string,
        pass: string,
    ): Promise<AuthFlowResult> => {
        try {
            const userData = await api.login({ email, password: pass });
            if (userData.success) {
                syncFromUserBase(userData);
                if (userData.user_details) {
                    toast.success("Success Login");
                } else {
                    toast.error("Authentication failed");
                }
                return { success: true, msg: userData.msg };
            }

            if (userData.statusCode === 401) {
                toast.error(userData.msg);
                return {
                    success: false,
                    msg: userData.msg,
                    statusCode: 401,
                    current_sessions: userData.current_sessions,
                    device_limit: userData.device_limit,
                };
            }

            const errorMsg =
                userData?.msg || "Login failed. Please try again.";
            toast.error(errorMsg);
            return { success: false, msg: errorMsg };
        } catch (error) {
            toast.error("Something went wrong.");
            return { success: false, msg: "Something went wrong." };
        }
    };

    const signupWithEmail = async (
        name: string,
        email: string,
        password: string,
        otp: string,
        utm_medium?: string,
        utm_source?: string,
    ): Promise<AuthFlowResult> => {
        try {
            const userData = await api.signUp({
                name,
                email,
                password,
                otp,
                utm_medium,
                utm_source,
            });
            if (userData.success) {
                syncFromUserBase(userData);
                toast.success("Success SignUp");
                return { success: true, msg: userData.msg };
            }
            const errorMsg = userData.msg || "Something went wrong.";
            toast.error(errorMsg);
            return { success: false, msg: userData.msg };
        } catch (error) {
            toast.error("Something went wrong.");
            return { success: false, msg: "Something went wrong." };
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                userPurchases,
                userLoading: loading,
                loginWithGoogle,
                loginWithEmail,
                signupWithEmail,
                checkAuth,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
