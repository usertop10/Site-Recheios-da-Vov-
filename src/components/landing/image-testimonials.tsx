import Image from 'next/image';
import SectionTitle from './section-title';

const testimonials = [
  {
    src: "https://storage.googleapis.com/monorepo-prod-422213.appspot.com/b2841961-3a01-443b-8c54-1502f74659b9",
    alt: "Depoimento de aluna 1",
    hint: "testimonial screenshot"
  },
  {
    src: "https://storage.googleapis.com/monorepo-prod-422213.appspot.com/b2841961-3a01-443b-8c54-1502f74659b9",
    alt: "Depoimento de aluna 2",
    hint: "testimonial screenshot"
  },
  {
    src: "https://storage.googleapis.com/monorepo-prod-422213.appspot.com/b2841961-3a01-443b-8c54-1502f74659b9",
    alt: "Depoimento de aluna 3",
    hint: "testimonial screenshot"
  },
  {
    src: "https://storage.googleapis.com/monorepo-prod-422213.appspot.com/b2841961-3a01-443b-8c54-1502f74659b9",
    alt: "Depoimento de aluna 4",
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
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="flex justify-center">
              <Image
                src={testimonial.src}
                alt={testimonial.alt}
                width={300}
                height={533}
                className="rounded-lg shadow-lg w-full max-w-xs h-auto"
                data-ai-hint={testimonial.hint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
