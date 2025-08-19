import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const learnItems = [
  {
    image: 'https://i.imgur.com/C6YvAcP.jpeg',
    hint: 'cake with filling',
    title: 'Recheios Estruturados',
    description: 'Ninho com Nutella, Dois Amores, Abacaxi, Maracujá e mais.',
  },
  {
    image: 'https://i.imgur.com/NEshX25.jpeg',
    hint: 'chocolate cake',
    title: 'Massas Perfeitas',
    description: 'Chocolate, Red Velvet, Baunilha, Cenoura, etc.',
  },
  {
    image: 'https://i.imgur.com/R38cD3g.jpeg',
    hint: 'decorated cake',
    title: 'Bolos Decorados Completos',
    description: 'Montagem, estrutura e finalização.',
  },
  {
    image: 'https://i.imgur.com/w7NXoOR.jpeg',
    hint: 'chocolate icing',
    title: 'Coberturas Perfeitas',
    description: 'Chantininho, Ganache, Buttercream, Glacê Real.',
  },
];

export default function Learn() {
  return (
    <section id="learn" className="py-12 sm:py-20 lg:py-24 bg-primary/10">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
            <span className="bg-primary/80 px-4 py-2 rounded-md inline-block">O QUE VOCÊ VAI APRENDER</span>
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-sm mx-auto sm:max-w-6xl">
          {learnItems.map((item, index) => (
            <Card key={index} className="overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105">
              <Image
                src={item.image}
                alt={item.title}
                width={600}
                height={400}
                className="w-full object-cover"
                data-ai-hint={item.hint}
              />
              <CardContent className="p-6">
                <CardTitle className="text-xl font-bold mb-2">{item.title}</CardTitle>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center px-4 sm:px-0 flex justify-center">
            <a href="https://pay.cakto.com.br/5yuat7h_513436">
                <Button size="lg" className="bg-[#00C851] text-white hover:bg-[#00C851]/90 text-xs sm:text-lg h-10 sm:h-14 px-4 shadow-lg font-bold uppercase w-full max-w-md">
                    QUERO APRENDER ESSAS RECEITAS AGORA
                </Button>
            </a>
        </div>
      </div>
    </section>
  );
}
