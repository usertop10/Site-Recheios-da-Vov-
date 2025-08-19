'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const [viewerCount, setViewerCount] = useState(487);

  useEffect(() => {
    const interval = setInterval(() => {
      const change = Math.floor(Math.random() * 21) - 10; // -10 to +10
      setViewerCount(prev => Math.max(200, prev + change));
    }, 2500); // Update every 2.5 seconds

    return () => clearInterval(interval);
  }, []);


  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container text-center px-4 sm:px-6 lg:px-8">
        <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-tight max-w-4xl mx-auto" style={{ fontFamily: "Poppins, sans-serif" }}>
          Transforme <span style={{ color: '#FF007F' }}>Receitas Práticas</span> em até <span style={{ color: '#00C851' }}>R$3.735 por mês</span> — mesmo que você não tenha experiência ou nunca tenha cozinhado!
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-base sm:text-lg text-muted-foreground">
          Receitas simples e lucrativas que qualquer pessoa consegue fazer — ideal para vender pelo WhatsApp!
        </p>
        <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg font-bold text-muted-foreground uppercase">
          ASSISTA O VÍDEO ABAIXO COMPLETO E DESCUBRA COMO!
        </p>
        <div className="flex justify-center mt-2">
            <ChevronDown className="h-8 w-8 text-accent animate-bounce" />
        </div>

        <div className="mt-2 sm:mt-4 relative max-w-sm mx-auto">
          <div className="aspect-[9/16] rounded-lg overflow-hidden shadow-2xl mx-auto border-4 border-gray-800 bg-black">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/HbB-KJes9NM?rel=0&showinfo=0&autoplay=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
        
        <div className="mt-6 text-center">
          <p className="font-semibold">
            <span className="text-accent">{viewerCount}</span> pessoas estão assistindo agora!
          </p>
        </div>

        <div className="mt-4 px-4 sm:px-0 flex justify-center">
          <a href="https://pay.cakto.com.br/5yuat7h_513436">
            <Button size="lg" className="bg-[#00C851] text-white hover:bg-[#00C851]/90 text-xs sm:text-lg h-10 sm:h-14 px-4 sm:px-8 shadow-lg font-bold uppercase w-full max-w-md">
              SIM! QUERO COMEÇAR AGORA POR APENAS R$10
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
