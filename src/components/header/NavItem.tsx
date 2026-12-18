"use client";
import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Box, Span, ALink } from '@/components/ui-elements';
import { INavbarItem, INavbarCategory } from '@/interface/iNavbar';


interface DropdownItem extends INavbarItem {
    description?: string;
    subcategories?: INavbarItem[];
}


interface NavItemProps {
    label: string;
    hasDropdown?: boolean;
    href?: string;
    dropdownItems?: DropdownItem[];
    featureFirstDropdownItem?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({
    label,
    hasDropdown = false,
    dropdownItems = [],
    href,
    featureFirstDropdownItem = true,
}) => {
    const [openSubcategory, setOpenSubcategory] = React.useState<string | null>(null);
    const [subcategoryPosition, setSubcategoryPosition] = React.useState<{ top: number; left: number } | null>(null);
    const [isMobileOpen, setIsMobileOpen] = React.useState(false);
    const hoverTimeoutRef = React.useRef<number | null>(null);

    const clearHoverTimeout = () => {
        if (hoverTimeoutRef.current !== null) {
            window.clearTimeout(hoverTimeoutRef.current);
            hoverTimeoutRef.current = null;
        }
    };

    return (
        <Box className="relative group py-4 lg:py-8 flex flex-col lg:flex-row cursor-pointer">

            {/* LABEL */}
            <Box
                className="flex items-center justify-between w-full space-x-1"
                onClick={() => {
                    if (window.innerWidth < 1024 && hasDropdown) {
                        setIsMobileOpen(!isMobileOpen);
                    }
                }}
            >
                <Span className="text-[14px] xl:text-[16px] font-medium text-black group-hover:text-[#EC4899] transition-colors duration-200">
                    {href ? (
                        <ALink
                            href={href}
                            target="_self"
                            enableLegacy={false}
                            className="block"
                            title={label}
                        >
                            {label}
                        </ALink>
                    ) : (
                        label
                    )}
                </Span>

                {hasDropdown && (
                    <ChevronDown
                        size={18}
                        className={`text-black transition-transform duration-200 mt-0.5 
                        ${isMobileOpen ? 'rotate-180' : ''} 
                        lg:group-hover:rotate-180`}
                    />
                )}
            </Box>

            {/* UNDERLINE (desktop only) */}
            <Box className="hidden lg:block absolute bottom-7 left-0 w-0 h-0.5 bg-[#EC4899] group-hover:w-full transition-all duration-300 rounded-full" />

            {hasDropdown && dropdownItems.length > 0 && (
                <>
                    {/* ================= DESKTOP DROPDOWN ================= */}
                    <Box className="hidden lg:block absolute top-18.75 left-1/2 -translate-x-1/2 w-64 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 ease-out z-50">
                        <Box className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-gray-100 p-2 overflow-hidden">
                            <Box className="grid gap-1">
                                {dropdownItems.map((item, idx) => {
                                    const isFeaturedFirst = featureFirstDropdownItem && idx === 0;
                                    const useMainTypography =
                                        !featureFirstDropdownItem || isFeaturedFirst;
                                    const hasSubcategories = item.subcategories && item.subcategories.length > 0;

                                    return (
                                        <Box key={idx} className="relative">
                                            <Box
                                                className={`group/subcategory flex flex-col rounded-xl transition-colors duration-200 hover:bg-gray-50 cursor-pointer ${isFeaturedFirst
                                                    ? "p-3.5 pb-2"
                                                    : featureFirstDropdownItem
                                                        ? "px-3 py-1"
                                                        : "px-3 py-2"
                                                    }`}
                                                onMouseEnter={(e) => {
                                                    if (hasSubcategories) {
                                                        clearHoverTimeout();
                                                        const rect = e.currentTarget.getBoundingClientRect();
                                                        setSubcategoryPosition({
                                                            top: rect.top,
                                                            left: rect.right + 20
                                                        });
                                                        setOpenSubcategory(item.title);
                                                    }
                                                }}
                                                onMouseLeave={() => {
                                                    if (hasSubcategories) {
                                                        clearHoverTimeout();
                                                        hoverTimeoutRef.current = window.setTimeout(() => {
                                                            setOpenSubcategory(null);
                                                            hoverTimeoutRef.current = null;
                                                        }, 120);
                                                    }
                                                }}
                                            >
                                                <Box className="flex items-center justify-between">
                                                    {item.href ? (
                                                        <ALink
                                                            href={item.href}
                                                            target="_self"
                                                            enableLegacy={false}
                                                            className={`block text-gray-800 group-hover/item:text-[#EC4899] ${useMainTypography
                                                                ? "text-[14px] font-semibold leading-snug xl:text-[15px]"
                                                                : "text-[11px] font-medium leading-snug xl:text-[13px]"
                                                                }`}
                                                            title={item.title}
                                                        >
                                                            {item.title}
                                                        </ALink>
                                                    ) : (
                                                        <Span
                                                            className={`text-gray-800 group-hover/item:text-[#EC4899] ${useMainTypography
                                                                ? "text-[14px] font-semibold leading-snug xl:text-[15px]"
                                                                : "text-[11px] font-medium leading-snug xl:text-[13px]"
                                                                }`}
                                                        >
                                                            {item.title}
                                                        </Span>
                                                    )}

                                                    {hasSubcategories && (
                                                        <ChevronDown
                                                            size={14}
                                                            className={`text-gray-400 transition-transform duration-200 ${openSubcategory === item.title ? 'rotate-180' : ''
                                                                }`}
                                                        />
                                                    )}
                                                </Box>

                                                {isFeaturedFirst ? (
                                                    <Box
                                                        className="bg_linear mt-2 h-1 w-full shrink-0 rounded-full opacity-50"
                                                        aria-hidden
                                                    />
                                                ) : null}
                                            </Box>
                                        </Box>
                                    );
                                })}
                            </Box>
                        </Box>
                    </Box>

                    {/* ================= MOBILE DROPDOWN ================= */}
                    {isMobileOpen && (
                        <Box className="lg:hidden w-full mt-2 bg-white rounded-xl border border-gray-100 px-3 py-2">
                            {dropdownItems.map((item, idx) => (
                                <Box key={idx} className="py-2.5 border-b last:border-b-0">

                                    <Span className="text-[14px] leading-5 text-gray-800 font-medium">
                                        {item.title}
                                    </Span>

                                    {item.subcategories && (
                                        <Box className="ml-3 mt-1">
                                            {item.subcategories.map((subItem, subIdx) => (
                                                <ALink
                                                    key={subIdx}
                                                    href={subItem.href}
                                                    className="block text-[13px] text-gray-600 py-1"
                                                    title={subItem.title}
                                                >
                                                    {subItem.title}
                                                </ALink>
                                            ))}
                                        </Box>
                                    )}
                                </Box>
                            ))}
                        </Box>
                    )}
                </>
            )}

            {/* DESKTOP SUBCATEGORY FLOAT */}
            {openSubcategory && subcategoryPosition && (
                <Box
                    className="hidden lg:block fixed z-60 bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-gray-100 p-2 w-64"
                    style={{
                        top: `${subcategoryPosition.top}px`,
                        left: `${subcategoryPosition.left}px`
                    }}
                    onMouseEnter={() => {
                        clearHoverTimeout();
                    }}
                    onMouseLeave={() => {
                        clearHoverTimeout();
                        hoverTimeoutRef.current = window.setTimeout(() => {
                            setOpenSubcategory(null);
                            hoverTimeoutRef.current = null;
                        }, 120);
                    }}
                >
                    <Box className="grid gap-1">
                        {dropdownItems
                            .find(item => item.title === openSubcategory)
                            ?.subcategories?.map((subItem, subIdx) => (
                                <ALink
                                    key={subIdx}
                                    href={subItem.href}
                                    target="_self"
                                    enableLegacy={false}
                                    className="group/subitem flex flex-col rounded-xl transition-colors duration-200 hover:bg-gray-50 px-3 py-2"
                                    title={subItem.title}
                                >
                                    <Span className="text-gray-800 group-hover/subitem:text-[#EC4899] text-[11px] font-medium leading-snug xl:text-[13px]">
                                        {subItem.title}
                                    </Span>
                                </ALink>
                            ))}
                    </Box>
                </Box>
            )}

            {/* SEO Link Detection for Subcategories */}
            <div style={{ display: 'none' }} aria-hidden="true">
                {dropdownItems.map((item, idx) =>
                    item.subcategories?.map((subItem, subIdx) => (
                        <ALink
                            key={`${idx}-${subIdx}`}
                            href={subItem.href}
                            target="_self"
                            enableLegacy={false}
                            title={subItem.title}
                        >
                            {subItem.title}
                        </ALink>
                    ))
                )}
            </div>
        </Box>
    );
};

export default NavItem;