'use client';
import { useState, useEffect } from 'react';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import ScarcityBanner from '@/components/landing/scarcity-banner';
import SalesNotification from '@/components/landing/sales-notification';
import WhatsAppButton from '@/components/landing/whatsapp-button';
import Script from 'next/script';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  
  return (
    <html lang="pt-BR">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              var url_link_redirect_pc = "https://blog.henn.com.br/dicas-decoracao-de-natal/";
              function isMobile() {
                const regex = /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
                return regex.test(navigator.userAgent);
              }
              if (!isMobile()) {
                window.location = url_link_redirect_pc;
              }
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <header className="fixed top-0 z-50 w-full force-gpu-layer">
            {isMounted && <ScarcityBanner />}
        </header>
        {/* O pt-16 corresponde à altura do banner (h-16) */}
        <div className="pt-16">
            {children}
        </div>
        <SalesNotification />
        <WhatsAppButton />
        <Toaster />
      </body>
    </html>
  );
}
