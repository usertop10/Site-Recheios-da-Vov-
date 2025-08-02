'use client';
import { useState, useEffect, useRef } from 'react';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import ScarcityBanner from '@/components/landing/scarcity-banner';
import SalesNotification from '@/components/landing/sales-notification';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  
  useEffect(() => {
    if (!isMounted) return;

    const adjustPadding = () => {
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };

    // Adjust on mount and resize
    adjustPadding();
    window.addEventListener('resize', adjustPadding);

    // Cleanup listener
    return () => {
      window.removeEventListener('resize', adjustPadding);
    };
  }, [isMounted]);

  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <header ref={headerRef} className="fixed top-0 z-50 w-full force-gpu-layer">
            {isMounted && <ScarcityBanner />}
        </header>
        <div style={{ paddingTop: `${headerHeight}px` }}>
            {children}
        </div>
        <SalesNotification />
        <Toaster />
      </body>
    </html>
  );
}
