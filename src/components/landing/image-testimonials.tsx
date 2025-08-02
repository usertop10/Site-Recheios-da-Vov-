import Image from 'next/image';
import SectionTitle from './section-title';

export default function ImageTestimonials() {
  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-primary/20">
      <div className="container">
        <SectionTitle
          title="O QUE AS NOSSAS ALUNAS ESTÃO FALANDO SOBRE OS RECHEIOS SECRETOS:"
          className="text-2xl tracking-tight sm:text-3xl font-bold"
        />
        <div className="mt-8 flex justify-center">
          <Image
            src="https://storage.googleapis.com/monorepo-prod-422213.appspot.com/64936383-36fa-450f-a957-37c76a917e3f"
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
