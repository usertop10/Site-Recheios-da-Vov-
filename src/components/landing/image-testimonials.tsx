import Image from 'next/image';
import SectionTitle from './section-title';

const testimonials = [
  {
    src: "https://i.imgur.com/nPZjZk7.jpeg",
    alt: "Depoimento de aluna 1",
    hint: "testimonial screenshot"
  }
];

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
            src={testimonials[0].src}
            alt={testimonials[0].alt}
            width={300}
            height={533}
            className="rounded-lg shadow-lg w-full max-w-xs h-auto"
            data-ai-hint={testimonials[0].hint}
          />
        </div>
      </div>
    </section>
  );
}
