"use client"
import { useEffect, useState } from "react";
import { isMobileDevice } from "@/utils/utils";

export function useScreenHeight() {
    const [screenHeight, setScreenHeight] = useState(typeof window === 'undefined' ? 0 : window.innerHeight);

    useEffect(() => {
        function handleResize() {
            setScreenHeight(window.innerHeight);
        }

        handleResize();

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return screenHeight;
}

export function useScreenWidth() {
    const [screenWidth, setScreenWidth] = useState(typeof window === 'undefined' ? 0 : window.innerWidth);

    useEffect(() => {
        function handleResize() {
            setScreenWidth(window.innerWidth);
        }

        handleResize();

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return screenWidth;
}

export function isMobileWidth(screenWidth?: number) {
    if (typeof screenWidth === "number") {
        return screenWidth < 767;
    }
    return useScreenWidth() < 767;
}

export function isSm(screenWidth: number): boolean {
    return screenWidth >= 640;
}

export function isMd(screenWidth: number): boolean {
    return screenWidth >= 768;
}

export function isLg(screenWidth: number): boolean {
    return screenWidth >= 1024;
}

export function isXl(screenWidth: number): boolean {
    return screenWidth >= 1280;
}

export function is2Xl(screenWidth: number): boolean {
    return screenWidth >= 1536;
}

export const calculateHeight = (
    width: number,
    height: number,
    newWidth: number
) => {
    return (height / width) * newWidth;
};

export const calculatePaddingBottom = (
    width: number,
    height: number,
) => {
    return `${(height / width) * 100}%`;
};

export const getNewDimen = (
    width: number,
    height: number,
    newWidth: number,
    maxWidth: number,
) => {
    if (width < maxWidth) {
        return "";
    }
    return `?width=${newWidth}&height${calculateHeight(width, height, newWidth)}`;
};

export const scrollToCenterIfNotVisible = (element: HTMLElement | null, options?: { mobileOffset?: number }
) => {
    if (element) {
        const rect = element.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;

        const isFullyVisible = rect.top >= 0 && rect.bottom <= windowHeight;

        if (!isFullyVisible) {
            const { mobileOffset = 100 } = options || {};

            const scrollY = isMobileDevice()
                ? rect.top + window.pageYOffset + mobileOffset // adjust offset if needed
                : rect.top + window.pageYOffset - windowHeight / 2 + rect.height / 2;

            window.scrollTo({ top: scrollY, behavior: 'smooth' });
        }
    }
};
// module.exports = {
//     theme: {
//         screens: {
//             'sm': '640px',
//             // => @media (min-width: 640px) { ... }
//
//             'md': '768px',
//             // => @media (min-width: 768px) { ... }
//
//             'lg': '1024px',
//             // => @media (min-width: 1024px) { ... }
//
//             'xl': '1280px',
//             // => @media (min-width: 1280px) { ... }
//
//             '2xl': '1536px',
//             // => @media (min-width: 1536px) { ... }
//         }
//     }
// }
