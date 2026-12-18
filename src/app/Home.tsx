"use client";
import { AuthProvider } from '@/components/authentication/AuthContext';
import Header from '@/components/header/Header';
import { Box } from '@/components/ui-elements';
import { NavProvider } from '@/context/NavContext';
import store from '@/redux/store';
import { setDomainAuth, setGclid } from '@/utils/auth-datas';
import { initPerformanceOptimizations } from '@/utils/performance-optimization';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { Provider } from 'react-redux';

const AddOrganization = dynamic(() => import("@/components/seo-meta/Add"), {
    ssr: false,
    loading: () => null
});

const GlobalLoader = dynamic(() => import('@/components/layout/GlobalLoader'), {
    ssr: false,
    loading: () => null
});

const AddFbEvent = dynamic(() => import("@/components/seo-meta/AddFbEvent"), {
    ssr: false,
    loading: () => null
});

const AddClarity = dynamic(() => import("@/components/seo-meta/AddClarity"), {
    ssr: false,
    loading: () => null
});

const AddGoogleTag = dynamic(() => import("@/components/seo-meta/AddGoogleTag"), {
    ssr: false,
    loading: () => null
});

const AddGoogleAds = dynamic(() => import("@/components/seo-meta/AddGoogleAds"), {
    ssr: false,
    loading: () => null
});

function ScrollToTopOnPathname(): null {
    const pathname = usePathname();
    useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

export default function HomePage({ children, isLoggedIn: loginProp, headerHierarchy, _gclid, addHideHeader }: { children: React.ReactNode, isLoggedIn: boolean, headerHierarchy: any, _gclid?: string, addHideHeader: boolean }) {
    const [isLoggedIn, setIsLoggedIn] = useState(loginProp);
    const pathname = usePathname();
    const isPaymentGateway = pathname?.startsWith('/payment-gateway');
    const isExporterRoute = pathname?.startsWith("/exporter/");
    const isPrivacyPolicy2 = pathname?.startsWith('/privacy-policy-2');
    const isFeedback = pathname?.startsWith('/feedback');

    useEffect(() => {
        _gclid && setGclid(_gclid);
        setDomainAuth();
    }, []);

    useEffect(() => {
        initPerformanceOptimizations();
    }, []);

    return (
        <Provider store={store}>
            <AuthProvider>
                <html lang="en">
                    <head>
                        <link rel="preload" href="/fonts/body/PlusJakartaSans-Regular.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
                        <link rel="preload" href="/fonts/body/PlusJakartaSans-Medium.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
                        <link rel="preload" href="/fonts/body/PlusJakartaSans-Bold.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
                        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
                        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                        <link
                            rel="stylesheet"
                            href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&family=Dancing+Script:wght@600;700&display=swap"
                            media="print"
                            onLoad={() => {
                                if (window.requestIdleCallback) {
                                    window.requestIdleCallback(() => {
                                        const link = document.querySelector('link[href*="Playfair+Display"]');
                                        if (link) {
                                            (link as HTMLLinkElement).media = 'all';
                                        }
                                    });
                                } else {
                                    requestAnimationFrame(() => {
                                        const link = document.querySelector('link[href*="Playfair+Display"]');
                                        if (link) {
                                            (link as HTMLLinkElement).media = 'all';
                                        }
                                    });
                                }
                            }}
                        />
                        <noscript>
                            <link
                                rel="stylesheet"
                                href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&family=Dancing+Script:wght@600;700&display=swap"
                            />
                        </noscript>
                        <link rel="icon" href="/logo/favi.png" />
                        <meta name="format-detection" content="telephone=no" />
                        <meta name="google-site-verification" content="XoD_wZVIfrvtIKXKdHsrBNlyOeOStBlxWK_J6CGpaiA" />
                        <meta name="msvalidate.01" content="5F0A5AD54973C237C6105406C8600B59" />
                        <AddGoogleTag />
                        <AddOrganization />
                        <AddFbEvent />
                        <AddClarity />
                        <AddGoogleAds />
                    </head>
                    <body>
                        <NavProvider headerHierarchy={headerHierarchy}>
                            <Box style={{
                                minHeight: '100vh',
                                width: '100%',
                                backgroundColor: '#fff',
                                display: 'flex',
                                flexDirection: 'column',
                                overflowX: 'clip'
                            }}>

                                {!isExporterRoute && !isPaymentGateway && !addHideHeader && !isPrivacyPolicy2 && !isFeedback && (
                                    <Header
                                        isLoggedIn={isLoggedIn}
                                        setIsLoggedIn={setIsLoggedIn}
                                        headerHierarchy={headerHierarchy}
                                    />
                                )}

                                <main className={isExporterRoute || isPaymentGateway || addHideHeader || isPrivacyPolicy2 || isFeedback ? "" : "mt-14"}>
                                    <ScrollToTopOnPathname />
                                    {children}
                                </main>
                                <Toaster
                                    position="top-center"
                                    toastOptions={{
                                        duration: 4000,
                                        style: {
                                            background: '#363636',
                                            color: '#fff',
                                        },
                                    }}
                                    containerStyle={{ zIndex: 2147483647 }}
                                />
                                <GlobalLoader />
                                {/* <CookieConsent /> */}
                            </Box>
                        </NavProvider>
                    </body>
                </html>
            </AuthProvider>
        </Provider>
    )
}
