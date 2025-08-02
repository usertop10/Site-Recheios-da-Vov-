import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import ScarcityBanner from '@/components/landing/scarcity-banner';
import SalesNotification from '@/components/landing/sales-notification';

export const metadata: Metadata = {
  title: 'Receitas Práticas',
  description: 'Aprenda a fazer recheios incríveis sem usar o fogão!',
};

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
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Poppins:wght@700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Lilita+One&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ScarcityBanner />
        {children}
        <SalesNotification />
        <Toaster />
      </body>
    </html>
  );
}
