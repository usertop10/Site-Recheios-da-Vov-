'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star } from 'lucide-react';
import SectionTitle from './section-title';

const testimonials = [
  {
    name: 'Patrícia M. | São Paulo - SP',
    avatar: 'https://i.imgur.com/KTp8R9W.png',
    avatarFallback: 'PM',
    text: "Eu juro que achava que não ia conseguir, nunca tinha feito nada na cozinha, mas depois da primeira semana já vendi meus primeiros docinhos! Tô muito feliz e animada, obrigada por tudo mesmo!",
    rating: 5,
  },
  {
    name: 'Jéssica Oliveira | Feira de Santana - BA',
    avatar: 'https://i.imgur.com/EwNxnx4.png',
    avatarFallback: 'JO',
    text: "Gente, que curso maravilhoso! Super explicadinho, fácil de acompanhar, e o suporte foi incrível. Tenho 64 anos e mesmo assim consegui fazer as receitas. Já fiz meu primeiro lucro e agora tô fazendo mais de mil reais todo mês com meus doces 🥹❤️ nunca imaginei! Tô muito grata.",
    rating: 5,
  },
  {
    name: 'Camila Dias | Curitiba - PR',
    avatar: 'https://i.imgur.com/xDC9yGT.png',
    avatarFallback: 'CD',
    text: "Confesso que fiquei com medo de cair em golpe, mas foi a melhor coisa que fiz! Já tô com encomenda pro mês todo e as clientes amaram os doces 😍 valeu cada centavo!",
    rating: 5,
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-12 sm:py-20 lg:py-24">
      <div className="container">
        <SectionTitle
            title="Amado por Confeiteiras de Todo o Brasil"
            subtitle="Não acredite apenas na nossa palavra. Veja o que as pessoas que compraram o livro têm a dizer."
        />
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.avatarFallback}</AvatarFallback>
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
