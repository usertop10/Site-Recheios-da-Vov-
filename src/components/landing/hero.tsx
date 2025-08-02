import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="py-12 sm:py-20 lg:py-24">
      <div className="container text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Learn to make incredible fillings
          <br />
          without using the stove!
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
          Discover a world of flavor with our exclusive collection of no-bake recipes. Perfect for beginners and seasoned bakers alike.
        </p>
        <div className="mt-8">
          <a href="#checkout">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg h-12 px-8">
              Get It Now
            </Button>
          </a>
        </div>
        <div className="mt-10 sm:mt-12">
          <Image
            src="https://placehold.co/1000x600.png"
            alt="EasyFill Recipe Book Cover"
            width={1000}
            height={600}
            className="rounded-lg shadow-2xl mx-auto"
            data-ai-hint="dessert recipe book"
            priority
          />
        </div>
      </div>
    </section>
  );
}
