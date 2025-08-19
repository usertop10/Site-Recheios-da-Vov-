import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const bonusItems = [
  {
    image: 'https://i.imgur.com/v09ZZue.png',
    hint: 'truffles jar',
    title: 'Docinhos que Derretem na Boca',
    description: 'Receita campeã de vendas no potinho',
  },
  {
    image: 'https://i.imgur.com/NYPLBFw.jpeg',
    hint: 'iced cake',
    title: 'Bolos Gelados que Vendem Sozinhos',
    description: 'Simples de fazer, vendem o dia todo',
  },
  {
    image: 'https://i.imgur.com/qiaMPKH.jpeg',
    hint: 'brigadeiro gourmet',
    title: 'Brigadeirão Gourmet',
    description: 'Receita rápida e com alta margem de lucro',
  },
  {
    image: 'https://i.imgur.com/lsmMTMA.jpeg',
    hint: 'pricing table',
    title: 'Tabela de Precificação',
    description: 'Descubra exatamente quanto cobrar pra lucrar de verdade',
  },
];

export default function Bonus() {
  return (
    <section id="bonus" className="py-12 sm:py-20 lg:py-24 bg-gradient-to-r from-pink-500 to-purple-500">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight uppercase sm:text-4xl text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
            <span className="bg-black/20 px-4 py-2 rounded-md inline-block">🎁 ALGUNS DOS BÔNUS EXCLUSIVOS e gratuitos que recebe ao fazer a compra:</span>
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
                className="w-full h-auto object-cover"
                data-ai-hint={item.hint}
              />
              <CardContent className="p-6 text-center">
                <CardTitle className="text-xl font-bold mb-2 text-accent">{item.title}</CardTitle>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center px-4 sm:px-0 flex justify-center">
            <a href="https://pay.cakto.com.br/5yuat7h_513436">
                <Button size="lg" className="bg-[#36D25B] text-white hover:bg-[#36D25B]/90 text-xs sm:text-lg h-10 sm:h-14 px-4 sm:px-8 shadow-lg font-bold uppercase w-full max-w-md">
                    QUERO ESSES BÔNUS EXCLUSIVOS TAMBÉM
                </Button>
            </a>
        </div>
      </div>
    </section>
  );
}
