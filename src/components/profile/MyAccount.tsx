"use client";
import { useAuth } from '@/components/authentication/AuthContext';
import { getUser,handleLogout } from '@/components/authentication/utils';
import LoadingAndErrorLayout from '@/components/loading/LoadingAndErrorLayout';
import PaymentHistory from '@/components/profile/components/PaymentHistory';
import PersonalInfo from '@/components/profile/components/PersonalInfo';
import TemplateHistory from '@/components/profile/components/TemplateHistory';
import ProfileImage from '@/components/profile/ProfileImage';
import CustomHead from '@/components/seo-meta/CustomHead';
import { Box,Button,Span,Typography } from '@/components/ui-elements';
import FavouriteTemplates from '@/components/profile/components/FavouriteTemplates';
import { IUserBase } from '@/interface/iUser';
import { RootState } from '@/redux';
import { getCookieValWithoutDec } from '@/utils/auth-datas';
import { ArrowLeft,ArrowRight,CreditCard,HelpCircle,History,LogOut,User } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React,{ useEffect,useState } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { IoHeart } from 'react-icons/io5';


interface Props {
    user: IUserBase | undefined,
    isLoading: boolean,
    hasError: boolean
}

export type ProfileType =
    | "Personal Info"
    | "Subscription"
    | "Template Purchase History"
    | "Favourites"
    | "Caricature Purchase History"
    | "Ai Credit History"
    | "Portfolio"
    | "Sign Out";

export default function MyAccount() {
    const dispatch = useDispatch();
    const [state, setState] = useState<Props>({ user: undefined, isLoading: true, hasError: false });
    const { user, userLoading, checkAuth } = useAuth();
    useEffect((): void => {
        checkAuth();
    }, []);

    useEffect((): void => {
        if (user) {
            setState({ user: { user, purHistory: [], subsHistory: [], success: true, statusCode: 200, msg: "Loaded!!", isNewUser: false, ipData: { ip: "", cc: "", cn: "", cur: "" }, user_details: { active_sessions: [], bio: "", device_limit: 0, email: user.email, name: user.name, number: user.number || "", subscription: "", uid: user.uid }, current_sessions: [], active_sessions: [], device_limit: 0, token: "", session: {} }, isLoading: false, hasError: false });
        } else if (!userLoading) {
            setState({ user: undefined, isLoading: false, hasError: true });
        }
    }, [user, userLoading]);

    function getUserDetail(): void {
        setState({ ...state, isLoading: true, hasError: false })
        getUser({
            dispatch,
            successCallback: (data: IUserBase): void => {
                setState({ user: data, isLoading: false, hasError: false });
            },
            errorCallback: (): void => {
                setState({ ...state, isLoading: false, hasError: true });
            }
        });
    }

    return (
        <Box className="w-full h-full">
            <CustomHead title={"My Account"} robots={"noindex"} />
            <LoadingAndErrorLayout
                isLoading={state.isLoading}
                hasError={state.hasError}
                hasData={!!state.user}
                onClick={getUserDetail}>
                {state.user && (
                    <Page userBase={state.user} />
                )}
            </LoadingAndErrorLayout>
        </Box>
    )
}

function Page({ userBase }: { userBase: IUserBase }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [activeTab, setActiveTab] = useState<ProfileType>("Personal Info");
    const [isMobileSubViewOpen, setIsMobileSubViewOpen] = useState(false);
    const user: IUserBase = useSelector((state: RootState) => state.actions.userInfo) || userBase;

    useEffect(() => {
        const tabParam = searchParams?.get("tab");
        if (tabParam) {
            const lower = tabParam.toLowerCase();
            if (lower === "favourites" || lower === "favorites" || lower === "favourite" || lower === "favorite") {
                setActiveTab("Favourites");
                setIsMobileSubViewOpen(true);
            } else if (lower === "subscription") {
                setActiveTab("Subscription");
                setIsMobileSubViewOpen(true);
            } else if (lower === "history" || lower === "purchase-history" || lower === "template-purchase-history") {
                setActiveTab("Template Purchase History");
                setIsMobileSubViewOpen(true);
            } else if (lower === "personal-info" || lower === "personal") {
                setActiveTab("Personal Info");
            }
        }
    }, [searchParams]);




    interface TabItem {
        name: ProfileType;
        label: string;
        icon: React.ReactNode;
        callback?: () => void;
    }

    const handleTabClick = (tab: TabItem) => {
        if (tab.callback) {
            tab.callback();
        } else {
            setActiveTab(tab.name);
            setIsMobileSubViewOpen(true);
            if (tab.name === "Personal Info") {
                window.history.replaceState(null, "", "/your-account");
            } else {
                window.history.replaceState(null, "", `/your-account?tab=${encodeURIComponent(tab.name)}`);
            }
        }
    };

    const tabsConfig: TabItem[] = [
        {
            name: "Personal Info",
            label: "Personal Info",
            icon: <User size={20} />,
        },
        {
            name: "Subscription",
            label: "Subscription",
            icon: <CreditCard size={20} />,
        },
        {
            name: "Template Purchase History",
            label: "Purchase History",
            icon: <History size={20} />,
        },
        {
            name: "Favourites",
            label: "Favourites",
            icon: <IoHeart size={20} className="text-[#FF2A54]" />,
        },
    ];

    return (
        <Box className="min-h-[calc(100vh-80px)] bg-linear-to-br from-rose-50 via-white to-rose-100/40">
            <Box className={`${(activeTab === "Subscription" || activeTab === "Template Purchase History" || activeTab === "Favourites") ? "max-w-none xl:max-w-[95%]" : "max-w-7xl"} mx-auto px-4 sm:px-6 lg:px-8 py-4 transition-all duration-300`}>
                <Box className="mb-10 hidden lg:block">
                    <Typography variant="h1" className="font-black text-[#1A1A1A] mb-2">
                        My Account
                    </Typography>
                    <Typography className="text-slate-500">
                        Welcome back, {user.user.name}! Manage your account settings.
                    </Typography>
                </Box>

                <Box className="flex flex-col lg:flex-row gap-5">
                    <Box className={`lg:w-80 shrink-0 ${isMobileSubViewOpen ? 'hidden lg:block' : 'block'}`}>
                        <Box className="flex items-center space-x-4 p-5 bg-white/70 backdrop-blur-xl rounded-[9999px] shadow-xl shadow-rose-100/30 border border-white/50 mb-6 w-full overflow-hidden">
                            <Box className="shrink-0 flex-none w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border border-gray-200 shadow-sm">
                                <ProfileImage
                                    src={user.user.photo_uri}
                                    name={user.user.name}
                                    className="w-full h-full object-cover"
                                />
                            </Box>
                            <Box className="min-w-0 flex-1">
                                <Typography textSize="text-lg" className="font-bold text-slate-900 truncate">
                                    {user.user.name}
                                </Typography>
                                <Typography textSize="text-sm" className="text-slate-400 truncate">
                                    {user.user.email}
                                </Typography>
                            </Box>
                        </Box>
                        <Box className="bg-white/70 backdrop-blur-xl rounded-4xl shadow-xl shadow-rose-100/30 border border-white/50 p-4 flex flex-col space-y-2 mb-4">
                            {tabsConfig.map((tab) => {
                                const isActive = tab.name === activeTab;
                                return (
                                    <Button
                                        key={tab.name}
                                        onClick={() => handleTabClick(tab)}
                                        className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all duration-300 group
                                        ${isActive
                                                ? 'bg_linear text-white shadow-lg shadow-rose-200'
                                                : 'text-black hover:bg-rose-50'
                                            }`}
                                    >
                                        <Box className="flex items-center space-x-3">
                                            <Span className={`p-2 rounded-xl transition-colors flex items-center justify-center
                                            ${isActive
                                                    ? 'bg-white/20'
                                                    : 'bg-rose-50 group-hover:bg-white group-hover:text-[#FF5B5B]'
                                                }`}>
                                                {tab.icon}
                                            </Span>
                                            <Typography textSize="text-[15px]" className="font-semibold">
                                                {tab.label}
                                            </Typography>
                                        </Box>
                                        <ArrowRight size={18} className={isActive ? 'text-white' : 'text-slate-300'} />
                                    </Button>
                                )
                            })}
                        </Box>

                        {/* Need Help Card */}
                        <Box className="relative overflow-hidden bg-white/70 backdrop-blur-xl rounded-4xl shadow-xl shadow-rose-100/30 border border-white/50 p-6 mb-8 group">
                            {/* Decorative background shape */}
                            <Box className="absolute -top-6 -right-6 w-24 h-24 bg-rose-100/50 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-500" />
                            <Box className="relative flex flex-col gap-4">
                                <Box className="flex items-center gap-3">
                                    <Box className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center">
                                        <HelpCircle className="w-5 h-5 text-rose-700" />
                                    </Box>
                                    <Typography textSize="text-lg" className="font-bold text-slate-800">
                                        Need Help?
                                    </Typography>
                                </Box>

                                <Typography textSize="text-sm" className="text-slate-500 leading-relaxed">
                                    Our support team is available 24/7 to help you with any issues.
                                </Typography>

                                <Button
                                    onClick={() => router.push("/contact-us")}
                                    className="w-full py-3 px-4 rounded-2xl border border-rose-200 text-rose-700 font-semibold hover:bg-rose-50 transition-colors">
                                    Contact Support
                                </Button>
                            </Box>
                        </Box>
                        <Button onClick={(): void => {
                            const device_id = getCookieValWithoutDec('dvi') || '';
                            void handleLogout(userBase.user.email, false, device_id);
                        }}
                            className="flex items-center space-x-3 px-6 text-slate-400 hover:text-rose-700 transition-colors group"
                        >
                            <LogOut size={20} className="group-hover:rotate-10 transition-transform" />
                            <Typography className="font-semibold">
                                Sign Out
                            </Typography>
                        </Button>
                    </Box>
                    <Box className="flex-1 min-w-0 w-full">
                        {isMobileSubViewOpen && (
                            <Box className="mb-2 flex items-center gap-3 lg:hidden">
                                <Button
                                    onClick={(): void => {
                                        setIsMobileSubViewOpen(false);
                                        window.history.replaceState(null, "", "/your-account");
                                    }}
                                    className="inline-flex items-center gap-1.5 rounded-full bg_linear px-4 py-2 text-sm font-semibold text-white shadow-md shadow-rose-200/50 hover:opacity-90 transition-opacity"
                                >
                                    <ArrowLeft size={15} />
                                    Back
                                </Button>
                                {/* <Typography
                                    textSize="text-base"
                                    className="font-bold text-slate-900 truncate"
                                >
                                    {activeTab}
                                </Typography> */}
                            </Box>
                        )}
                        {activeTab === "Personal Info" && (
                            <PersonalInfo userBase={user} />
                        )}
                        {activeTab === "Subscription" && (
                            <PaymentHistory items={user.subsHistory || []} userBase={user} />
                        )}
                        {activeTab === "Template Purchase History" && (
                            <TemplateHistory />
                        )}
                        {activeTab === "Favourites" && (
                            <FavouriteTemplates />
                        )}
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}
