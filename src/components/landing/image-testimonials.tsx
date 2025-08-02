import Image from 'next/image';
import SectionTitle from './section-title';

export default function ImageTestimonials() {
  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-primary/20">
      <div className="container">
        <SectionTitle
          title="O QUE AS NOSSAS ALUNAS ESTÃO FALANDO SOBRE OS RECHEIOS SECRETOS:"
          className="text-2xl tracking-tight sm:text-3xl font-semibold"
        />
        <div className="mt-8 flex justify-center">
          <Image
            src="https://storage.googleapis.com/aif-stg-prompt-gallery/prod/c3c9e6d1-419b-433a-8664-d4b998d361c4.png"
            alt="Depoimentos reais de alunas sobre o curso Recheios Secretos"
            width={850}
            height={1200}
            className="rounded-lg shadow-lg w-full max-w-xs h-auto"
            data-ai-hint="testimonials collage"
          />
        </div>
      </div>
    </section>
  );
}
