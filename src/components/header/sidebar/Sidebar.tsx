"use client";
import React, { useState, useEffect } from 'react';
import { X, ChevronDown, Phone, Icon, Dot } from 'lucide-react';
import { Box, Button, Typography, Span, ALink } from '@/components/ui-elements';
import { useRouter } from "next/navigation";
import { removeSession } from '@/utils/auth-datas';
import AuthButton from '@/components/authentication/AuthButton';
import { navData as staticNavData } from '@/components/header/sidebar/constant';
import { INavbarResponse, INavbarItem, INavbarCategory } from '@/interface/iNavbar';


interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    isLoggedIn: boolean;
    setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
    navData?: INavbarResponse | null;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, isLoggedIn, setIsLoggedIn, navData }) => {
    const menuData = navData ?? (staticNavData as unknown as INavbarResponse);

    const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
    const router = useRouter();

    const getAccordionLabel = (key: string) => {
        switch (key) {
            case "baby":
                return "Baby Shower";
            case "anniversary":
                return "Anniversary";
            default:
                return key.charAt(0).toUpperCase() + key.slice(1);
        }
    };

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            setActiveAccordion(null);
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const toggleAccordion = (key: string) => {
        setActiveAccordion(activeAccordion === key ? null : key);
    };

    return (
        <Box
            className={`fixed inset-0 z-200 lg:hidden transition-all duration-300 ${isOpen ? 'visible' : 'invisible'}`}
        >
            <Box
                className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                onClick={onClose}
            />
            <Box
                className={`absolute top-0 right-0 max-w-75 w-full h-full bg-white flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <Box className="flex items-center justify-between p-6 border-b border-transparent">
                    <Typography textSize="text-[22px]" className="font-bold text-[#1A1A1A]">Menu</Typography>
                    <Button
                        onClick={onClose}
                        aria-label="Close menu"
                        title="Close menu"
                        className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X size={24} className="text-[#1A1A1A]" />
                    </Button>
                </Box>
                <Box className="flex-1 overflow-y-auto px-6 py-4">
                    <Box className="space-y-1">
                        {(['wedding', 'engagement', 'birthday', 'baby'] as const).map((key) => {
                            const items = menuData[key];
                            if (!items || !Array.isArray(items)) return null;

                            return (
                                <Box key={key}>
                                    <Button
                                        onClick={() => toggleAccordion(key)}
                                        className="w-full flex items-center justify-between py-4 text-[17px] font-semibold text-[#1A1A1A] capitalize"
                                    >
                                        <Span>{getAccordionLabel(key)}</Span>
                                        <ChevronDown size={18} className={`text-gray-400 transition-transform ${activeAccordion === key ? 'rotate-180' : ''}`} />
                                    </Button>
                                    {activeAccordion === key && (
                                        <Box className="pl-4 space-y-4 pb-4 animate-in slide-in-from-top-2 duration-200">
                                            {items.map(sub => {
                                                const subItemData = sub as INavbarCategory;
                                                return (
                                                    <Box key={sub.title}>
                                                        <ALink
                                                            href={sub.href}
                                                            target="_self"
                                                            enableLegacy={false}
                                                            scroll={true}
                                                            enableRipple={false}
                                                            className="block text-[15px] font-bold text-[#525b69] hover:text-[#ed326a]"
                                                            style={{ textDecoration: "none" }}
                                                            title={sub.title}
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                onClose();
                                                                router.push(sub.href);
                                                            }}
                                                        >
                                                            {sub.title}
                                                        </ALink>
                                                        {subItemData.subcategories && subItemData.subcategories.length > 0 && (
                                                            <Box className="pl-4 mt-2 space-y-2">
                                                                {subItemData.subcategories.map((subItem: INavbarItem) => (
                                                                    <ALink
                                                                        key={subItem.title}
                                                                        href={subItem.href}
                                                                        target="_self"
                                                                        enableLegacy={false}
                                                                        scroll={true}
                                                                        enableRipple={false}
                                                                        className="flex items-center gap-2 text-[14px] font-medium text-[#575e6d] hover:text-[#ed326a]"
                                                                        style={{ textDecoration: "none" }}
                                                                        title={subItem.title}
                                                                        onClick={(e) => {
                                                                            e.preventDefault();
                                                                            onClose();
                                                                            router.push(subItem.href);
                                                                        }}
                                                                    >
                                                                        <span className="leading-5">{subItem.title}</span>
                                                                    </ALink>
                                                                ))}
                                                            </Box>
                                                        )}
                                                    </Box>
                                                );
                                            })}
                                        </Box>
                                    )}
                                </Box>
                            );
                        })}

                        <Box>
                            <Button
                                onClick={() => toggleAccordion('more')}
                                className="w-full flex items-center justify-between py-4 text-[17px] font-semibold text-[#1A1A1A]"
                            >
                                <Span>Explore More Categories</Span>
                                <ChevronDown size={18} className={`text-gray-400 transition-transform ${activeAccordion === 'more' ? 'rotate-180' : ''}`} />
                            </Button>
                            {activeAccordion === 'more' && (
                                <Box className="pl-4 space-y-4 pb-4 animate-in slide-in-from-top-2 duration-200">
                                    {menuData.more?.map(sub => (
                                        <Box key={sub.title}>
                                            <ALink
                                                href={sub.href}
                                                target="_self"
                                                enableLegacy={false}
                                                scroll={true}
                                                enableRipple={false}
                                                className="block text-[15px] font-semibold text-[#525b69] hover:text-[#ed326a]"
                                                style={{ textDecoration: "none" }}
                                                title={sub.title}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    onClose();
                                                    router.push(sub.href);
                                                }}
                                            >
                                                {sub.title}
                                            </ALink>
                                            {sub.subcategories && sub.subcategories.length > 0 && (
                                                <Box className="pl-4 mt-2 space-y-2">
                                                    {sub.subcategories.map(subItem => (
                                                        <ALink
                                                            key={subItem.title}
                                                            href={subItem.href}
                                                            target="_self"
                                                            enableLegacy={false}
                                                            scroll={true}
                                                            enableRipple={false}
                                                            className="flex items-center gap-2 text-[14px] font-medium text-[#575e6d] hover:text-[#ed326a]"
                                                            style={{ textDecoration: "none" }}
                                                            title={subItem.title}
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                onClose();
                                                                router.push(subItem.href);
                                                            }}
                                                        >
                                                            <span className="leading-5">{subItem.title}</span>
                                                        </ALink>
                                                    ))}
                                                </Box>
                                            )}
                                        </Box>
                                    ))}
                                </Box>
                            )}
                        </Box>

                        <Box>
                            <Button
                                onClick={() => toggleAccordion("other")}
                                className="w-full flex items-center justify-between py-4 text-[17px] font-semibold text-[#1A1A1A]"
                            >
                                <Span>Other</Span>
                                <ChevronDown
                                    size={18}
                                    className={`text-gray-400 transition-transform ${activeAccordion === "other" ? "rotate-180" : ""}`}
                                />
                            </Button>
                            {activeAccordion === "other" && (
                                <Box className="pl-4 space-y-4 pb-4 animate-in slide-in-from-top-2 duration-200">
                                    {menuData.other?.map((sub) => (
                                        <ALink
                                            key={sub.title}
                                            href={sub.href}
                                            target="_self"
                                            enableLegacy={false}
                                            scroll={true}
                                            enableRipple={false}
                                            className="block text-[15px] font-medium text-[#4B5563] hover:text-[#ed326a]"
                                            style={{ textDecoration: "none" }}
                                            title={sub.title}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                onClose();
                                                router.push(sub.href);
                                            }}
                                        >
                                            {sub.title}
                                        </ALink>
                                    ))}
                                </Box>
                            )}
                        </Box>

                        <Box>
                            <Button
                                onClick={() => {
                                    router.push("/pricing");
                                    onClose();
                                }}
                                className="w-full flex items-center gap-2 text-left py-4 text-[17px] font-semibold text-[#1A1A1A]"
                            >
                                <Span>Pricing</Span>
                            </Button>
                        </Box>
                    </Box>
                </Box>

                <Box className="p-6 border-t border-gray-100 mt-auto">
                    {isLoggedIn ? (
                        <Box className="space-y-1">
                            <Button
                                onClick={() => {
                                    router.push("/drafts");
                                    onClose();
                                }}
                                className="w-full flex items-center gap-2.5 text-left py-3 text-[16px] font-semibold text-[#1A1A1A] hover:text-[#ed326a] transition-colors"
                                aria-label="My Drafts"
                            >
                                My Drafts
                            </Button>
                            <Button
                                onClick={() => {
                                    router.push("/your-account?tab=Favourites");
                                    onClose();
                                }}
                                className="w-full flex items-center gap-2.5 text-left py-3 text-[16px] font-semibold text-[#1A1A1A] hover:text-[#ed326a] transition-colors"
                                aria-label="Favourites"
                            >
                                Favourites
                            </Button>
                            <Button
                                onClick={() => {
                                    router.push('/your-account');
                                    onClose();
                                }}
                                className="w-full text-left py-3 text-[16px] font-semibold text-[#1A1A1A] hover:text-[#ed326a] transition-colors"
                            >
                                My Account
                            </Button>

                            <Button
                                onClick={() => {
                                    removeSession();
                                    window.location.reload();
                                }}
                                className="w-full text-left py-3 text-[16px] font-semibold text-[#1A1A1A] hover:text-[#ed326a] transition-colors"
                            >
                                Sign out
                            </Button>
                        </Box>
                    ) : (
                        <Box className="flex flex-col gap-3">
                            <AuthButton setIsLoggedIn={setIsLoggedIn} />
                        </Box>
                    )}
                </Box>
            </Box>
        </Box>
    );
};

export default Sidebar;
