import Image from 'next/image';
import SectionTitle from './section-title';

export default function ImageTestimonials() {
  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-primary/20">
      <div className="container">
        <SectionTitle title="O QUE AS NOSSAS ALUNAS ESTÃO FALANDO SOBRE OS RECHEIOS SECRETOS:" />
        <div className="mt-8 flex justify-center">
          <Image
            src="https://placehold.co/850x1200.png"
            alt="Depoimentos reais de alunas sobre o curso Recheios Secretos"
            width={850}
            height={1200}
            className="rounded-lg shadow-lg w-full max-w-4xl h-auto"
            data-ai-hint="testimonials collage"
          />
        </div>
      </div>
    </section>
  );
}
