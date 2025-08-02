'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX } from 'lucide-react';

export default function Hero() {
  const [isMuted, setIsMuted] = useState(true);

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container text-center">
        <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Descubra o <span style={{ color: '#FF007F' }}>SEGREDO</span> 💖 das confeiteiras que{' '}
          <span style={{ color: '#00C851' }}>LUCRAM SEM FOGÃO</span> 💚
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
          Aprenda recheios incríveis sem usar fogão! Receba tudo no WhatsApp ou e-mail agora mesmo!
        </p>

        <div className="mt-8 sm:mt-10 relative max-w-sm mx-auto">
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

        <div className="mt-8">
          <a href="#checkout">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg h-14 px-8 animate-pulse">
              QUERO RECEBER AGORA!
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
