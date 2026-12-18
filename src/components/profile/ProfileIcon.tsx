import { useAuth } from '@/components/authentication/AuthContext';
import { getUser,handleLogout } from "@/components/authentication/utils";
import ProfileImage from "@/components/profile/ProfileImage";
import { Box,Divider,Typography } from "@/components/ui-elements";
import { IUserBase } from "@/interface/iUser";
import { RootState } from "@/redux";
import { getCookieValWithoutDec } from "@/utils/auth-datas";
import { LogOut, RotateCcw, UserRound } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import React,{ useEffect,useRef,useState } from "react";
import { useDispatch,useSelector } from "react-redux";

interface Props {
    user: IUserBase | undefined,
    isLoading: boolean,
    hasError: boolean
}

export default function ProfileIcon() {
    const dispatch = useDispatch();
    const pathname = usePathname();
    const [isOpen, setOpen] = React.useState<boolean>(false);
    const [state, setState] = useState<Props>({ user: undefined, isLoading: true, hasError: false });
    const profileRef = useRef<HTMLDivElement | null>(null);
    const { user, userLoading } = useAuth();

    const reduxUser = useSelector((state: RootState) => state.actions.userInfo);

    useEffect((): void => {
        if (reduxUser) {
            setState({ user: reduxUser, isLoading: false, hasError: false });
        } else if (user) {
            setState({ user: { user, purHistory: [], subsHistory: [], success: true, statusCode: 200, msg: "Loaded!!", isNewUser: false, ipData: { ip: "", cc: "", cn: "", cur: "" }, user_details: { active_sessions: [], bio: "", device_limit: 0, email: user.email, name: user.name, number: user.number || "", subscription: "", uid: user.uid }, current_sessions: [], active_sessions: [], device_limit: 0, token: "", session: {} }, isLoading: false, hasError: false });
        } else if (!userLoading) {
            setState({ user: undefined, isLoading: false, hasError: true });
        }
    }, [reduxUser, user, userLoading]);

    // function checkAuth(): void {
    //     if (userBase) {
    //         setState({ user: userBase, isLoading: false, hasError: false });
    //     } else {
    //         getUserDetail();
    //     }
    // }

    function getUserDetail(): void {
        setState({ ...state, isLoading: true, hasError: false });
        getUser({
            dispatch, successCallback: (data: IUserBase): void => {
                setState({ user: data, isLoading: false, hasError: false });
            }, errorCallback: (): void => {
                setState({ ...state, isLoading: false, hasError: true });
            }
        });
    }

    const handleClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>): void => {
        event.stopPropagation();
        event.preventDefault();
        // if (pathname === "/your-account") return;
        setOpen(!isOpen);
    };

    return (
        <LoadingLy user={state.user} isLoading={state.isLoading} hasError={state.hasError} onClick={getUserDetail}>
            {
                state.user && (
                    <Box className="flex items-center cursor-pointer">
                        <Box ref={profileRef} className="rounded-full overflow-hidden w-10 h-10 shrink-0 aspect-square"
                            onClick={handleClick}>
                            <ProfileImage src={state.user.user.photo_uri} name={state.user.user.name} className="w-full h-full object-cover" />
                        </Box>
                    </Box>
                )
            }

            {isOpen && state.user && (
                <ProfileMenu userBase={state.user} setOpen={setOpen} profileRef={profileRef} />
            )}
        </LoadingLy>
    );
}

function LoadingLy(props: Props & { children: React.ReactNode, onClick: () => void }) {
    return (
        <>
            {props.isLoading ? (
                <Box className="flex items-center animate-pulse cursor-pointer">
                    <Box className="rounded-full w-10 h-10 overflow-hidden bg-gray-300" />
                </Box>
            ) : props.hasError || !props.user ? (
                <Box className="flex items-center cursor-pointer">
                    <Box
                        className="rounded-full w-10 h-10 flex flex-row items-center justify-center overflow-hidden bg-gray-300"
                        onClick={props.onClick}>
                        <RotateCcw size={16} className="text-gray-700" />
                    </Box>
                </Box>
            ) : (
                props.children
            )}
        </>
    )
}

function ProfileMenu({ userBase, setOpen, profileRef }: {
    userBase: IUserBase
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
    profileRef: React.MutableRefObject<HTMLDivElement | null>
}) {

    const router = useRouter();
    const ref = useRef<HTMLDivElement | null>(null);
    const [opacity, setOpacity] = useState<number>(0);
    const device_id = getCookieValWithoutDec("dvi")

    useEffect(() => {

        setTimeout((): void => {
            setOpacity(1);
        }, 1);

        document.addEventListener("mousedown", handleClickOutside);
        return (): void => {
            document.removeEventListener("mousedown", handleClickOutside);
        };

    }, []);

    function handleClickOutside(event: MouseEvent) {
        if (profileRef.current && profileRef.current.contains(event.target as Node)) {
            return;
        }

        if (ref.current && !ref.current.contains(event.target as Node)) {

            setOpen(false);
        }
    }

    return (
        <Box ref={ref} className={'absolute bg-white rounded shadow-2xl right-0 m-2.5 transition-all duration-200'}
            style={{ opacity: opacity }}>
            <Box
                style={{
                    display: "flex",
                    gap: "15px",
                    alignItems: "center",
                    padding: "10px 30px",
                }}>
                {/* <Box
                    style={{
                        borderRadius: "100%",
                        width: "60px",
                        height: "60px",
                        overflow: "hidden",
                    }}> */}
                <ProfileImage src={userBase.user.photo_uri} name={userBase.user.name} className="w-15 h-15 rounded-full overflow-hidden" />
                {/* </Box> */}
                <Box>
                    <Typography variant={"h4"} className="mb-0">
                        {userBase.user.name}
                    </Typography>
                    <Typography
                        style={{
                            opacity: "0.7",
                            maxWidth: "173px",
                            textOverflow: "ellipsis",
                            overflow: "hidden",
                            marginBottom: "0",
                        }}>
                        {userBase.user.email}
                    </Typography>
                </Box>
            </Box>

            <Divider className={'w-full h-0.5 bg-[#efefef]'} />



            <Box onClick={(): void => {
                router.push("/your-account");
                setOpen(false);
            }} className="flex items-center text-[14px] p-2 m-2 gap-2 cursor-pointer rounded transition-all duration-100 hover:bg-gray-100 text-[#1C3048]">
                <UserRound size={18} className="shrink-0 text-rose-700" strokeWidth={2} aria-hidden />
                My Account
            </Box>

            <Box onClick={(): void => { void handleLogout(userBase.user.email, false, device_id); }} className="flex items-center text-[14px] p-2 m-2 gap-2 cursor-pointer rounded transition-all duration-100 hover:bg-gray-100 text-[#1C3048]">
                <LogOut size={18} className="shrink-0 text-rose-700" strokeWidth={2} aria-hidden />
                Sign out
            </Box>

        </Box>

    )

}