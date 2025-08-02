import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const bonusItems = [
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'chocolate truffles',
    title: 'Docinhos que Derretem na Boca',
    description: 'Receita campeã de vendas no potinho',
  },
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'gourmet brigadeiro',
    title: 'Brigadeiros Gourmet Lucrativos',
    description: 'Aprenda a fazer e vender os doces mais famosos',
  },
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'easter eggs',
    title: 'Páscoa Sem Crise',
    description: 'Ovos de colher e outras delícias para lucrar alto',
  },
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'ice cream dessert',
    title: 'Sobremesas Geladas',
    description: 'Venda muito no calor com receitas práticas',
  },
];

export default function Bonus() {
  return (
    <section id="bonus" className="py-12 sm:py-20 lg:py-24 bg-primary/20">
      <div className="container">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight uppercase sm:text-4xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Além de tudo isso, você vai ganhar +4 bônus exclusivos:
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bonusItems.map((item, index) => (
            <Card key={index} className="overflow-hidden shadow-lg bg-card border-none transform transition-transform duration-300 hover:scale-105 relative">
              <div className="absolute top-2 left-2 bg-[#36D25B] text-white text-xs font-bold uppercase px-2 py-1 rounded">
                Bônus Gratuito
              </div>
              <Image
                src={item.image}
                alt={item.title}
                width={600}
                height={400}
                className="w-full h-48 object-cover"
                data-ai-hint={item.hint}
              />
              <CardContent className="p-6 text-center">
                <CardTitle className="text-xl font-bold mb-2 text-accent">{item.title}</CardTitle>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
            <a href="#checkout">
                <Button size="lg" className="bg-[#36D25B] text-white hover:bg-[#36D25B]/90 text-lg h-14 px-8 shadow-lg font-bold uppercase">
                    QUERO ESSES BÔNUS EXCLUSIVOS TAMBÉM
                </Button>
            </a>
        </div>
      </div>
    </section>
  );
}
