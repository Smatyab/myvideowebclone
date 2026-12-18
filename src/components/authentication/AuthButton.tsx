"use client"
import React, { SetStateAction, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Box, Button } from "@/components/ui-elements";
import { setOpenLogin } from "@/redux/reducer/actionDataReducer";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux";
import emitter from "@/utils/emitter";

const DialogModal = dynamic(() => import("@/components/modals/DialogModal"), {
    ssr: false,
    loading: () => null,
});
const LoginBox = dynamic(() => import("./LoginBox"), {
    ssr: false,
    loading: () => null,
});
const ForgotPass = dynamic(() => import("./ForgotPass"), {
    ssr: false,
    loading: () => null,
});
const SignupBox = dynamic(() => import("./SignUpBox"), {
    ssr: false,
    loading: () => null,
});

export interface IAuthElementProps {
    openModal: boolean
    forgot: boolean
    openLogin: boolean
    openSignUp: boolean
    isReload?: boolean
}

export default function AuthButton({ setIsLoggedIn }: { setIsLoggedIn: React.Dispatch<SetStateAction<boolean>> }) {
    const dispatch = useDispatch();
    const openLogin: boolean = useSelector((state: RootState) => state.actions.openLogin);

    useEffect(() => {
        const handleOpenLoginModal = (): void => {
            setState({
                openModal: true,
                forgot: false,
                openLogin: true,
                openSignUp: false,
                isReload: false,
            });
        };

        emitter.on("openLoginModal", handleOpenLoginModal);

        return () => {
            emitter.off("openLoginModal", handleOpenLoginModal);
        };
    }, []);

    const [state, setState] = useState<IAuthElementProps>({
        openModal: false,
        forgot: false,
        openLogin: false,
        openSignUp: false,
        isReload: true,
    });

    useEffect((): void => {
        if (openLogin) {
            setState({
                openModal: true,
                forgot: false,
                openLogin: true,
                openSignUp: false,
                isReload: true,
            });
            return;
        }
        setState((prev) => {
            if (!prev.openModal) return prev;
            return {
                openModal: false,
                forgot: false,
                openLogin: false,
                openSignUp: false,
                isReload: true,
            };
        });
    }, [openLogin]);

    const handleClose = (): void => {
        dispatch(setOpenLogin(false));
        setState({
            openModal: false,
            forgot: false,
            openLogin: false,
            openSignUp: false,
            isReload: true,
        });
    };

    return (
        <>
            <Box className="w-auto flex justify-end items-center">
                <Login setState={setState} />
            </Box>

            {state.openModal && (
                <DialogModal open={state.openModal} onClose={handleClose}>
                    {
                        state.openSignUp ? (
                            <SignupBox state={state} setState={setState} setIsLoggedIn={setIsLoggedIn} />
                        ) : (
                            state.forgot ? (
                                <ForgotPass setState={setState} />
                            ) : (
                                <LoginBox
                                    state={state}
                                    setState={setState} setIsLoggedIn={setIsLoggedIn} />
                            )
                        )
                    }
                </DialogModal>
            )}
        </>
    );
}

function Login(props: { setState: React.Dispatch<React.SetStateAction<IAuthElementProps>> }) {
    const handleClickOpen = (): void => {
        props.setState({
            openModal: true,
            forgot: false,
            openLogin: true,
            openSignUp: false,
            isReload: true,
        });
    };

    return (
        <Box className="w-full">
            <Button
                style={{
                    textTransform: "none",
                    whiteSpace: "nowrap",
                }}
                className="h-10 min-w-22 rounded-full bg_linear px-5 text-[14px] font-semibold text-white shadow-[0_6px_18px_-4px_rgba(225,29,72,0.42)] transition-all duration-200 hover:shadow-[0_10px_22px_-6px_rgba(225,29,72,0.5)] hover:scale-[1.03] active:scale-[0.98] border-0"
                onClick={handleClickOpen}
            >
                Log in
            </Button>
        </Box>
    );
}
