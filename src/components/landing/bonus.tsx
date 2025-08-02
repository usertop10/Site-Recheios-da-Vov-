import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const bonusItems = [
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'chocolate truffles',
    title: '🍬 Docinhos que Derretem na Boca',
    description: 'Receitas fáceis para potinhos ou festas, com alto potencial de venda.',
  },
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'ice cream dessert',
    title: '🍧 Sobremesas Geladas pra Vender Muito',
    description: 'Receitas refrescantes e práticas para lucrar nos dias quentes.',
  },
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'diabetic friendly sweets',
    title: '💙 Doces Especiais para Diabéticos',
    description: 'Receitas sem açúcar, com ingredientes de baixo índice glicêmico.',
  },
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'recipe book',
    title: '🥄 Mini E-book: Recheios Saudáveis',
    description: 'Recheios fit com ingredientes acessíveis para bolos e tortas.',
  },
];

export default function Bonus() {
  return (
    <section id="bonus" className="py-12 sm:py-20 lg:py-24 bg-gradient-to-r from-pink-500 to-purple-500">
      <div className="container">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight uppercase sm:text-4xl text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
            🎁 BÔNUS EXCLUSIVOS e gratuitos que recebe ao fazer a compra:
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-sm mx-auto sm:max-w-none">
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
