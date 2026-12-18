"use client";
// import Loader from "@/components/aiTools/CommonCmp/Loader";
import React from "react";


function getScrollbarWidth(): number {
    if (typeof window !== 'undefined' && window.innerWidth > document.documentElement.clientWidth) {
        return window.innerWidth - document.documentElement.clientWidth;
    }
    return 0;
}

export function disableEvents(e: React.MouseEvent | React.TouchEvent) {
    e.preventDefault();
    e.stopPropagation();
}

export function showBodyScroll(): void {
    if (typeof document !== 'undefined') {
        const bodyElement: HTMLElement = document.documentElement;
        bodyElement.style.overflowY = "auto";
        bodyElement.style.paddingRight = "";
        bodyElement.style.boxSizing = "";
    }
}

export function hideBodyScroll(): void {
    if (typeof document !== 'undefined') {
        const bodyElement: HTMLElement = document.documentElement;
        const scrollbarWidth: number = getScrollbarWidth();
        bodyElement.style.overflowY = "hidden";
        !bodyElement.style.paddingRight && (bodyElement.style.paddingRight = `${scrollbarWidth}px`);
        bodyElement.style.boxSizing = "border-box";
    }
}

export function showLoader(): void {
    if (typeof document !== 'undefined') {
        const loaderLy: HTMLElement | null = document.getElementById('loader-ly');
        loaderLy && (loaderLy.style.display = 'block');
    }
}

export function hideLoader(): void {
    if (typeof document !== 'undefined') {
        const loaderLy: HTMLElement | null = document.getElementById('loader-ly');
        loaderLy && (loaderLy.style.display = 'none');
    }
}

// let loaderRoot: ReactDOM.Root | null = null;
// export const showLocalLoader = (id: string, title = "Generating...") => {
//     const container = document.getElementById(id);
//     if (!container) return;

//     if (container.querySelector(".loader-overlay")) return;

//     const overlay = document.createElement("div");
//     overlay.className = "loader-overlay absolute inset-0 z-50 bg-white/40 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 opacity-0";
//     container.style.position = "relative";
//     container.appendChild(overlay);

//     loaderRoot = ReactDOM.createRoot(overlay);
//     loaderRoot.render(React.createElement(Loader, { title }));
//     requestAnimationFrame(() => overlay.classList.add("opacity-100"));
// };

// export const hideLocalLoader = (id: string) => {
//     const container = document.getElementById(id);
//     if (!container) return;
//     const overlay = container.querySelector(".loader-overlay");
//     if (overlay) {
//         overlay.classList.remove("opacity-100");
//         setTimeout(() => overlay.remove(), 300);
//     }
//     loaderRoot = null;
// };