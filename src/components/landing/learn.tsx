import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const learnItems = [
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'healthy meal',
    title: '🍽️ Receitas Rápidas e Saudáveis',
    description: 'Prontas em até 20 minutos, com poucos ingredientes. Exemplos: Estrogonofe fit, escondidinho low carb, arroz de couve-flor.',
  },
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'airfryer food',
    title: '🍟 Airfryer Sem Segredos',
    description: 'Dicas e receitas práticas pra você dominar a Airfryer. Exemplos: Coxinha fit, pão de queijo sem queijo, batata rústica crocante.',
  },
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'gluten-free bread',
    title: '🌾 Receitas Sem Glúten e Sem Lactose',
    description: 'Ideais pra quem tem restrições alimentares ou busca uma rotina mais leve. Exemplos: Bolo de banana funcional, pãozinho de batata doce, panqueca de aveia.',
  },
  {
    image: 'https://placehold.co/600x400.png',
    hint: 'fit cake',
    title: '🍰 Recheios e Bolos Fit Sem Fogão',
    description: 'Versões saudáveis, criativas e sem necessidade de forno ou fogão — perfeitas pra quem quer praticidade ou vender com facilidade. Exemplos: Recheio de mousse proteica, bolo de aveia gelado, tortinha de limão no pote.',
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
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
