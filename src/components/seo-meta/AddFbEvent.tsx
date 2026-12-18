"use client";
import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { isProductionBuild } from "@/utils/utils";

export const defaultPixelId = '1352594906926882';

export default function AddFbEvent({ pixelId = defaultPixelId, defaultPageView = true }: {
    pixelId?: string,
    defaultPageView?: boolean
}) {
    const [update, setUpdate] = useState<boolean>(false);
    const showData = useRef<boolean>(false);

    useEffect(() => {
        const loadAnalytics = () => {
            showData.current = true;
            setUpdate(true);
        };

        const events = ["pointerdown", "mousedown", "mousemove", "keydown", "scroll", "touchstart"];
        events.forEach(event => {
            window.addEventListener(event, loadAnalytics, {
                once: true,
                passive: true,
            });
        });

        return () => {
            events.forEach(event => {
                window.removeEventListener(event, loadAnalytics);
            });
        };
    }, []);

    if (!showData.current) {
        return null;
    }
    return update && (
        <SetFbp
            defaultPageView={defaultPageView}
            pixelId={pixelId}
        />
    );
}

function SetFbp({
    defaultPageView,
    pixelId,
}: {
    defaultPageView: boolean;
    pixelId: string;
}) {
    return (
        <Script
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
                __html: `   
                          !function(f,b,e,v,n,t,s)
                          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                          n.queue=[];t=b.createElement(e);t.async=!0;
                          t.src=v;s=b.getElementsByTagName(e)[0];
                          s.parentNode.insertBefore(t,s)}(window, document,'script',
                          'https://connect.facebook.net/en_US/fbevents.js');
                          fbq('init', '${String(pixelId)}');
                          ${defaultPageView ? `fbq('track', 'PageView');` : ``}`,
            }}
        />
    );
}

export enum FacebookEvent {
    ADD_TO_PAYMENT = 'Add To Payment',
    ADD_TO_CART = 'Add To Cart',
    COMPLETE_REGISTRATION = 'Complete Registration',
    InitiateCheckout = 'InitiateCheckout',
    INITIATE_PURCHASE = 'InitiatePurchase',
    INITIATE_SUBSCRIBE = 'InitiateSubscribe',
    PURCHASE = 'Purchase',
    PURCHASE_FAILED = 'PurchaseFailed',
    SUBSCRIBE = 'Subscribe',
    SUBSCRIBE_FAILED = 'SubscribeFailed',
    SELLING = 'Selling',
    VIEW_CONTENT = 'View Content',
    EXPORT = 'Export',
    DOWNLOAD = 'Download',
    LANDING_PAGE_VIEW = 'Landing Page View',
    PLAN_BUTTON = 'Plan Button',
    THANK_YOU_PAGE_VIEW = 'Thank You Page View',
}

const defaultEvents = ["InitiateCheckout", "Purchase", "Subscribe"];
export const facebookEvent = (eventName: FacebookEvent, ...args: any[]) => {
    if (typeof window !== "undefined" && (window as any).fbq && isProductionBuild()) {
        let type: string = defaultEvents.includes(eventName.toString()) ? "track" : "trackCustom";
        (window as any).fbq(type, eventName.toString(), ...args);
    }
};
