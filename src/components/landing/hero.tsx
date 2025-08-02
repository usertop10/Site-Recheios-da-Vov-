'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, Volume2, VolumeX } from 'lucide-react';

export default function Hero() {
  const [isMuted, setIsMuted] = useState(true);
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
      <div className="container text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl leading-tight max-w-4xl mx-auto" style={{ fontFamily: "'Lilita One', cursive" }}>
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
          <div className="aspect-[9/16] rounded-lg overflow-hidden shadow-2xl mx-auto border-4 border-gray-800">
            <video
              src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted={isMuted}
              playsInline
            />
          </div>
           <Button
            size="icon"
            variant="secondary"
            className="absolute bottom-4 right-4 rounded-full"
            onClick={() => setIsMuted((prev) => !prev)}
          >
            {isMuted ? <VolumeX /> : <Volume2 />}
            <span className="sr-only">Toggle Sound</span>
          </Button>
        </div>
        
        <div className="mt-6 text-center">
          <p className="font-semibold">
            <span className="text-accent">{viewerCount}</span> pessoas estão assistindo agora!
          </p>
        </div>

        <div className="mt-4">
          <a href="#checkout">
            <Button size="lg" className="bg-[#00C851] text-white hover:bg-[#00C851]/90 text-lg h-14 px-8 shadow-lg font-bold uppercase">
              SIM! QUERO COMEÇAR AGORA POR APENAS R$10
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
