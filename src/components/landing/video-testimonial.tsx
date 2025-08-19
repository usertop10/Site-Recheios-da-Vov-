import { Button } from '@/components/ui/button';

export default function VideoTestimonial() {
  return (
    <section id="video-testimonial" className="py-12 sm:py-20 lg:py-24">
      <div className="container max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="bg-card p-6 sm:p-10 rounded-xl shadow-2xl border">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Assista e <span className="text-accent">descubra</span> como é fácil começar
            </h2>
          </div>
          <div className="mt-8 aspect-video w-full max-w-3xl mx-auto rounded-lg overflow-hidden shadow-lg">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/xVJ3unlES_c"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <div className="mt-8 text-center px-4 sm:px-0 flex justify-center">
            <a href="https://pay.cakto.com.br/5yuat7h_513436">
              <Button size="lg" className="bg-[#00C851] text-white hover:bg-[#00C851]/90 text-xs sm:text-lg h-10 sm:h-14 px-4 sm:px-8 shadow-lg font-bold uppercase w-full max-w-md">
                JÁ VI COMO É FÁCIL, QUERO COMEÇAR
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
