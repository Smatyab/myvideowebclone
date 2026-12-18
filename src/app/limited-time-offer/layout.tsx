import AddFbEvent from "@/components/seo-meta/AddFbEvent";
import { Box } from "@/components/ui-elements";
import { Toaster } from "react-hot-toast";
import React from "react";
import Loader from "@/components/layout/GlobalLoader";
import AddGoogleTag from "@/components/seo-meta/AddGoogleTag";
import AddClarity from "@/components/seo-meta/AddClarity";

export default function OfferPackageLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            {/* Next.js automatically injects these link tags into the HTML head element */}
            <link rel="preconnect" href="https://media.craftyartapp.com" />
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

            <AddGoogleTag />
            <AddFbEvent />
            <AddClarity />

            <Box style={{
                minHeight: '100vh',
                width: '100%',
                backgroundColor: '#0B0007', // Set background color to match the dark luxury theme
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
            }}>
                <main className="w-full flex-grow">
                    {children}
                </main>
                <Toaster containerStyle={{ zIndex: 2147483647 }} />
                <Loader />
            </Box>
        </>
    );
}
