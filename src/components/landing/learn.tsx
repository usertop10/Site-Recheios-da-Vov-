import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const learnItems = [
  {
    image: 'https://storage.googleapis.com/gen-studio-dev/images/dd1c6f93-455b-4375-9c59-1e353e6b777a.jpeg',
    hint: 'cake with filling',
    title: 'Recheios Estruturados',
    description: 'Ninho com Nutella, Dois Amores, Abacaxi, Maracujá e mais.',
  },
  {
    image: 'https://storage.googleapis.com/gen-studio-dev/images/f33a8cb1-8b27-4638-958b-030e46a782a6.jpeg',
    hint: 'chocolate cake',
    title: 'Massas Perfeitas',
    description: 'Chocolate, Red Velvet, Baunilha, Cenoura, etc.',
  },
  {
    image: 'https://storage.googleapis.com/gen-studio-dev/images/220b33b9-1d22-4217-a060-91a109e338c0.jpeg',
    hint: 'decorated cake',
    title: 'Bolos Decorados Completos',
    description: 'Montagem, estrutura e finalização.',
  },
  {
    image: 'https://storage.googleapis.com/gen-studio-dev/images/8053c7a6-697b-4813-aaa7-0051e03108c4.jpeg',
    hint: 'chocolate icing',
    title: 'Coberturas Perfeitas',
    description: 'Chantininho, Ganache, Buttercream, Glacê Real.',
  },
];

export default function Learn() {
  return (
    <section id="learn" className="py-12 sm:py-20 lg:py-24 bg-primary/10">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
            O que você vai <span className="text-accent">aprender</span>
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {learnItems.map((item, index) => (
            <Card key={index} className="overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105">
              <Image
                src={item.image}
                alt={item.title}
                width={600}
                height={400}
                className="w-full h-48 object-cover"
                data-ai-hint={item.hint}
              />
              <CardContent className="p-6">
                <CardTitle className="text-xl font-bold mb-2">{item.title}</CardTitle>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
            <a href="#checkout">
                <Button size="lg" className="bg-[#00C851] text-white hover:bg-[#00C851]/90 text-lg h-14 px-8 shadow-lg font-bold uppercase">
                    QUERO APRENDER ESSAS RECEITAS AGORA
                </Button>
            </a>
        </div>
      </div>
    </section>
  );
}
