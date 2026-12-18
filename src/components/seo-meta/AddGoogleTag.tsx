"use client";
import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";

export default function AddGoogleTag() {
    const [update, setUpdate] = useState<boolean>(false);
    const showData = useRef<boolean>(false);

    useEffect(() => {
        const loadAnalytics = () => {
            if (!showData.current) {
                showData.current = true;
                setUpdate(true);
            }
        };

        const events = ["pointerdown", "mousedown", "mousemove", "keydown", "scroll", "touchstart"];
        events.forEach((event) => {
            window.addEventListener(event, loadAnalytics, {
                once: true,
                passive: true,
            });
        });

        return () => {
            events.forEach((event) => {
                window.removeEventListener(event, loadAnalytics);
            });
        };
    }, []);

    if (!showData.current || !update) {
        return null;
    }

    return <AddGoogle />;
}

function AddGoogle() {
    return (
        <>
            <Script
                src="https://www.googletagmanager.com/gtag/js?id=G-D8G2LDE3MP"
            />

            <Script
                id="google-tag"
                dangerouslySetInnerHTML={{
                    __html: `
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}

                    gtag('js', new Date());

                    // Google Analytics
                    gtag('config', 'G-D8G2LDE3MP');

                    // Google Ads
                    gtag('config', 'AW-18141416479');
                  `,
                }}
            />
        </>
    );
}

export const gtmEvent = (event: string, params: any = {}) => {
    if (typeof window !== "undefined") {
        (window as any).dataLayer = (window as any).dataLayer || [];
        (window as any).dataLayer.push({ event, ...params });
    }
};