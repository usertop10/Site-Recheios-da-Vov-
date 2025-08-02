import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const bonusItems = [
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'chocolate truffles',
    title: '🍬 Docinhos que Derretem na Boca',
    description: 'Receitas perfeitas para montar no potinho ou servir em festas. Fáceis de fazer e com altíssimo potencial de venda. Inclui: Brigadeiro de leite em pó, beijinho low carb, creme de ninho com morango sem fogão.',
  },
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'ice cream dessert',
    title: '🍧 Sobremesas Geladas pra Vender Muito no Calor',
    description: 'Receitas práticas e refrescantes, ideais pra quem quer lucrar nos dias quentes com doces que encantam. Inclui: Pavê no copinho, mousse de frutas gelado, geladinho gourmet saudável.',
  },
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'diabetic friendly sweets',
    title: '💙 Doces Especiais para Diabéticos',
    description: 'Receitas sem açúcar refinado, feitas com ingredientes de baixo índice glicêmico, pensadas para quem precisa ou prefere controlar o açúcar. Inclui: Pudim low carb, brigadeiro funcional, mousse de maracujá sem açúcar. Extras: Guia com dicas de adoçantes naturais e seguros.',
  },
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'recipe book',
    title: '🥄 Mini E-book: 10 Recheios Saudáveis e Lucrativos',
    description: 'Recheios fit com ingredientes acessíveis, perfeitos pra montar bolos de pote, tortinhas ou doces em camadas. Inclui: Creme de whey com cacau, mousse de banana proteico, recheio de coco low carb. Bônus: Tabela de custo x lucro estimado.',
  },
];

export default function Bonus() {
  return (
    <section id="bonus" className="py-12 sm:py-20 lg:py-24 bg-primary/20">
      <div className="container">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight uppercase sm:text-4xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
            🎁 BÔNUS EXCLUSIVOS — Pra você aprender, aplicar e lucrar com receitas práticas e irresistíveis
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
