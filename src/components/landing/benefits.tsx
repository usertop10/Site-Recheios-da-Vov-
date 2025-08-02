import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BookOpen, Sparkles, Clock } from 'lucide-react';

const benefits = [
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: '+50 Receitas Práticas',
    description: 'Mais de 50 receitas testadas, econômicas e práticas para encantar sua família e amigos.'
  },
  {
    icon: <Clock className="h-8 w-8 text-primary" />,
    title: 'Economize Tempo e Gás',
    description: 'Crie delícias em minutos sem acender o fogão. Mais tempo para você aproveitar!'
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'Solte Sua Criatividade',
    description: 'Explore combinações de sabores e técnicas únicas que tornarão suas sobremesas inesquecíveis.'
  }
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-12 sm:py-20 lg:py-24 bg-primary/10">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Por que Você Vai Amar Este E-book</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Reunimos tudo o que você precisa para se tornar um mestre em recheios sem fogão em um lindo livro digital.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-center bg-card shadow-lg">
              <CardHeader className="items-center">
                <div className="bg-primary/20 p-4 rounded-full">
                  {benefit.icon}
                </div>
                <CardTitle className="mt-4">{benefit.title}</CardTitle>
                <CardDescription className="mt-2 text-base">
                  {benefit.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
