import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Jéssica M.',
    avatar: 'JM',
    text: "Este livro de receitas mudou o jogo! Os recheios são muito fáceis de fazer e absolutamente deliciosos. Minha família não se cansa do recheio de mousse de chocolate.",
    rating: 5,
  },
  {
    name: 'David L.',
    avatar: 'DL',
    text: "Eu estava cético sobre 'sem fogão' no início, mas uau. A qualidade e o sabor são de primeira. As receitas são claras, econômicas e os resultados são consistentemente incríveis.",
    rating: 5,
  },
  {
    name: 'Amanda S.',
    avatar: 'AS',
    text: "Comprei para economizar tempo e valeu a pena! A variedade de receitas é incrível. É minha nova arma secreta para festas e encontros. Altamente recomendado!",
    rating: 5,
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-12 sm:py-20 lg:py-24">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ fontFamily: 'Poppins, sans-serif' }}>Amado por Confeiteiros de Todo o Brasil</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Não acredite apenas na nossa palavra. Veja o que as pessoas que compraram o livro têm a dizer.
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
                  <AvatarImage src={`https://placehold.co/40x40.png?text=${testimonial.avatar}`} alt={testimonial.name} />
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
