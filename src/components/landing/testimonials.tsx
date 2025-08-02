import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Jessica M.',
    avatar: 'JM',
    text: "This recipe book is a game-changer! The fillings are so easy to make and absolutely delicious. My family can't get enough of the chocolate mousse filling.",
    rating: 5,
  },
  {
    name: 'David L.',
    avatar: 'DL',
    text: "I was skeptical about 'no-bake' at first, but wow. The quality and flavor are top-notch. The recipes are clear, economical, and the results are consistently amazing.",
    rating: 5,
  },
  {
    name: 'Amanda S.',
    avatar: 'AS',
    text: "I bought this to save time, and it has delivered! The variety of recipes is incredible. It's my new secret weapon for potlucks and parties. Highly recommended!",
    rating: 5,
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-12 sm:py-20 lg:py-24">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Loved by Bakers Everywhere</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Don't just take our word for it. Here's what people who've bought the book have to say.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="flex flex-col">
              <CardContent className="pt-6 flex-grow">
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="mt-4 text-muted-foreground italic">"{testimonial.text}"</p>
              </CardContent>
              <CardHeader className="flex-row items-center gap-4 pt-2">
                <Avatar>
                  <AvatarImage src="https://placehold.co/40x40.png" alt={testimonial.name} />
                  <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-base font-medium">{testimonial.name}</CardTitle>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
