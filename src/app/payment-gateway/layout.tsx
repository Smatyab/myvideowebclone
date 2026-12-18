import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { Box } from "@/components/ui-elements";
import PaymentGatewayProviders from "./PaymentGatewayProviders";

export const metadata: Metadata = {
  title: "Checkout | My Video Invites",
  description: "Complete your purchase securely.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&family=Satisfy&family=Dancing+Script&display=swap"
        />
        <link rel="icon" href="/logo/favi.png" />
      </head>
      <body id="body">
        <PaymentGatewayProviders>
          <Box style={{
            minHeight: '100vh',
            width: '100%',
            backgroundColor: '#FFF5F6',
            backgroundImage: 'radial-gradient(circle at top, #FFF0F2 0%, #FFF9FA 70%, #FFFFFF 100%)',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative'
          }}>
            <main>
              {children}
            </main>
            <Toaster containerStyle={{ zIndex: 2147483647 }} />
          </Box>
        </PaymentGatewayProviders>
      </body>
    </html>
  );
}
