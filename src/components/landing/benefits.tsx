import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BookOpen, Sparkles, Clock } from 'lucide-react';

const benefits = [
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: '50+ Practical Recipes',
    description: 'More than 50 tested, economical, and practical recipes to delight your family and friends.'
  },
  {
    icon: <Clock className="h-8 w-8 text-primary" />,
    title: 'Save Time & Energy',
    description: 'Create delicious treats in minutes without turning on the stove. More time for you to enjoy!'
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'Unleash Your Creativity',
    description: 'Explore unique flavor combinations and techniques that will make your desserts unforgettable.'
  }
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-12 sm:py-20 lg:py-24 bg-primary/10">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Why You'll Love This eBook</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We've packed everything you need to become a no-bake master into one beautiful digital book.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-center bg-card shadow-lg">
              <CardHeader className="items-center">
                <div className="bg-primary/20 p-4 rounded-full">
                  {benefit.icon}
                </div>
                <CardTitle className="mt-4">{benefit.title}</CardTitle>
                <CardDescription className="mt-2 text-base">
                  {benefit.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
