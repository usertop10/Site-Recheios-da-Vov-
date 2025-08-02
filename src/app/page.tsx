import Benefits from '@/components/landing/benefits';
import Bonus from '@/components/landing/bonus';
import CTA from '@/components/landing/cta';
import Footer from '@/components/landing/footer';
import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import ImageTestimonials from '@/components/landing/image-testimonials';
import Learn from '@/components/landing/learn';
import Motives from '@/components/landing/motives';
import Testimonials from '@/components/landing/testimonials';
import VideoTestimonial from '@/components/landing/video-testimonial';
import BeforeAfter from '@/components/landing/before-after';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Benefits />
        <Motives />
        <Learn />
        <BeforeAfter />
        <VideoTestimonial />
        <ImageTestimonials />
        <Bonus />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
