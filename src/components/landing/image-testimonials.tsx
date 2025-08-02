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
            src="https://storage.googleapis.com/aif-stg-prompt-gallery/prod/de77061f-68ea-4654-874e-28b3f20a9a3b.jpeg"
            alt="Depoimentos reais de alunas sobre o curso Recheios Secretos"
            width={850}
            height={1200}
            className="rounded-lg shadow-lg w-full max-w-sm h-auto"
            data-ai-hint="testimonials collage"
          />
        </div>
      </div>
    </section>
  );
}
