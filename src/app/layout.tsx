'use client';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import ScarcityBanner from '@/components/landing/scarcity-banner';
import SalesNotification from '@/components/landing/sales-notification';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased pt-16">
        <header className="fixed top-0 z-50 w-full">
            <ScarcityBanner />
        </header>
        <div className="pt-0">
            {children}
        </div>
        <SalesNotification />
        <Toaster />
      </body>
    </html>
  );
}
