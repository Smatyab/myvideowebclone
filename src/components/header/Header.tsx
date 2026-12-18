"use client";
import React, { useState, useEffect, JSX } from 'react';
import { Menu, FileText, Phone, Heart } from 'lucide-react';
import NavItem from '@/components/header/NavItem';
import { Box, Button, ALink, NonDraggableImage } from '@/components/ui-elements';
import ProfileIcon from '../profile/ProfileIcon';
import AuthButton from '../authentication/AuthButton';
import emitter from '@/utils/emitter';
import { useRouter } from "next/navigation";
import { useDispatch } from 'react-redux';
import { setOpenLogin } from '@/redux/reducer/actionDataReducer';
import Sidebar from './sidebar/Sidebar';
import { navData } from './sidebar/constant';
import { handleSupportWhatsapp } from '@/utils/utils';
import ApiService from '@/services/api';
import { INavbarResponse } from '@/interface/iNavbar';
import { FaWhatsapp } from "react-icons/fa";



interface Props {
    isLoggedIn: boolean;
    setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
    headerHierarchy?: INavbarResponse | null;
}

export default function Header(props: Props): JSX.Element {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [dynamicNavData, setDynamicNavData] = useState<INavbarResponse | null>(
        props.headerHierarchy ? { ...props.headerHierarchy, other: navData.other as any } : null
    );
    const router = useRouter();
    const dispatch = useDispatch();

    useEffect(() => {
        if (dynamicNavData) return;
        const fetchNavData = async () => {
            try {
                const response = await ApiService.getHeaderHierarchy();
                if (response && response.success) {
                    setDynamicNavData({ ...response, other: navData.other as any });
                }
            } catch (error) {
            }
        };
        fetchNavData();
    }, [dynamicNavData]);


    const { isLoggedIn, setIsLoggedIn } = props;

    const handleFavoriteClick = (): void => {
        if (isLoggedIn) {
            router.push("/your-account?tab=Favourites");
        } else {
            dispatch(setOpenLogin(true));
            emitter.emit("openLoginModal");
        }
    };

    useEffect(() => {
        const handleLoginSuccess = (): void => {
            setIsLoggedIn(true);
        };
        emitter.on("loginSuccess", handleLoginSuccess);
        return () => {
            emitter.off("loginSuccess", handleLoginSuccess);
        };
    }, [setIsLoggedIn]);

    return (
        <>
            <Box id="global-website-header" className={`fixed top-0 z-50 bg-white w-full shadow-[2px_4px_40px_#2623241a]`}>
                <Box className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-6 xl:px-6">
                    <Box className="flex justify-between items-center h-14">
                        <Box className="shrink-0">
                            <ALink
                                href="/"
                                target="_self"
                                enableLegacy={false}
                                scroll={true}
                                enableRipple={false}
                                className="inline-block"
                                style={{ textDecoration: "none" }}
                                title="Myvideoinvites - Home"
                            >

                                <Box className="flex items-center cursor-pointer">
                                    {/* Logo icon */}
                                    <Box className="shrink-0">
                                        <NonDraggableImage
                                            src="/logo/logoo.svg"
                                            alt="Myvideoinvites"
                                            className="h-10 md:h-12 lg:h-14 w-auto"
                                            title='Myvideoinvites'
                                            height={333}
                                            width={291}
                                        />
                                    </Box>

                                    {/* Logo text */}
                                    <Box className="flex items-center -ml-1 md:-ml-2">

                                        <NonDraggableImage
                                            src="/logo/name.svg"
                                            alt="Myvideoinvites"
                                            className="h-10 w-auto mt-2.5"
                                            title='Myvideoinvites'
                                            width={300}
                                            height={80}

                                        />
                                    </Box>
                                </Box>
                            </ALink>
                        </Box>
                        <nav className="hidden lg:flex items-center gap-2.5 xl:gap-8 2xl:gap-8">
                            <NavItem label="Wedding" hasDropdown dropdownItems={dynamicNavData?.wedding ?? []} />
                            <NavItem label="Engagement" hasDropdown dropdownItems={dynamicNavData?.engagement ?? []} />
                            <NavItem label="Birthday" hasDropdown dropdownItems={dynamicNavData?.birthday ?? []} />
                            <NavItem label="Baby Shower" hasDropdown dropdownItems={dynamicNavData?.baby ?? []} />
                            <NavItem
                                label="Explore More Categories"
                                hasDropdown
                                dropdownItems={dynamicNavData?.more ?? []}
                                featureFirstDropdownItem={false}
                            />
                            <NavItem label="Other" hasDropdown dropdownItems={dynamicNavData?.other ?? []} featureFirstDropdownItem={false} />
                            <NavItem
                                label="Pricing"
                                href="/pricing"
                            />
                        </nav>


                        <Box className="hidden lg:flex items-center space-x-4 xl:space-x-5">
                            <Button
                                onClick={handleFavoriteClick}
                                className="w-10 h-10 flex items-center justify-center rounded-full border border-[#EC4899] text-[#EC4899] hover:border-rose-600 hover:text-rose-600 transition-all duration-200 cursor-pointer"
                                aria-label="Favourites"
                                title="Favourites"
                            >
                                <Heart className="fill-current" size={18} strokeWidth={2.5} />
                            </Button>

                            {isLoggedIn && (
                                <Button
                                    onClick={() => router.push("/drafts")}
                                    className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-100 text-gray-500 hover:border-[#EC4899] hover:text-[#EC4899] transition-all duration-200 cursor-pointer"
                                    aria-label="Open Drafts"
                                    title="Open Drafts"
                                >
                                    <FileText size={18} strokeWidth={2.5} />
                                </Button>
                            )}

                            {
                                isLoggedIn ? (
                                    <Box>
                                        <ProfileIcon />
                                    </Box>
                                ) : (
                                    <Box className="flex items-center gap-2">
                                        <ALink
                                            href={handleSupportWhatsapp()}
                                            target="_blank"
                                            rel="nofollow"
                                            enableLegacy={true}
                                            enableRipple={false}
                                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EC4899] text-[#EC4899] transition-all duration-200 hover:border-rose-600 hover:text-rose-600"
                                            style={{ textDecoration: 'none' }}
                                            aria-label="Chat on WhatsApp"
                                            title="Chat on WhatsApp"
                                        >
                                            <Phone size={18} strokeWidth={2.5} />
                                        </ALink>
                                        <AuthButton setIsLoggedIn={() => { setIsLoggedIn(true); }} />
                                    </Box>
                                )}
                        </Box>

                        <Box className="lg:hidden! lg:bg-red-700 flex items-center space-x-2">
                            <Button
                                onClick={handleFavoriteClick}
                                className="flex items-center justify-center w-10 h-10 rounded-full border border-[#EC4899] text-[#EC4899] hover:border-rose-600 hover:text-rose-600 transition-all duration-200 cursor-pointer"
                                aria-label="Favourites"
                                title="Favourites"
                            >
                                <Heart className="fill-current" size={18} strokeWidth={2.5} />
                            </Button>
                            {/* {!isLoggedIn ? ( */}
                            <ALink
                                rel="nofollow"
                                href={handleSupportWhatsapp()}
                                enableLegacy={true}
                                enableRipple={false}
                                target="_blank"
                                className="pointer-events-auto flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white shadow-[0_6px_18px_rgba(37,211,102,0.28)] transition-all duration-300 hover:scale-105 active:scale-95 group relative overflow-hidden cursor-pointer"
                                style={{ textDecoration: 'none' }}
                                aria-label="Call us"
                                title="Call us"
                            >
                                <FaWhatsapp className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12 relative z-10" />
                            </ALink>
                            {/* ) : null} */}
                            <Button
                                onClick={() => setIsMobileMenuOpen(true)}
                                aria-label="Open mobile menu"
                                title="Open mobile menu"
                                className="p-2 rounded-md text-gray-600 hover:text-[#FF5B5B]"
                            >
                                <Menu size={28} />
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </Box>

            <Sidebar
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
                isLoggedIn={isLoggedIn}
                setIsLoggedIn={setIsLoggedIn}
                navData={dynamicNavData ?? undefined}
            />

        </>
    );
}
