import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, DollarSign, TrendingUp, BarChart, Heart, Users } from 'lucide-react';

const motives = [
  {
    icon: <GraduationCap className="h-8 w-8 text-accent" />,
    title: 'Aprenda Mesmo Sendo Totalmente Iniciante',
    description: 'Método simples e direto, ideal pra quem nunca fez doce.',
  },
  {
    icon: <DollarSign className="h-8 w-8 text-accent" />,
    title: 'Baixo Investimento',
    description: 'Comece com pouco. Ingredientes acessíveis e baratos.',
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-accent" />,
    title: 'Mercado em Crescimento',
    description: 'Confeitaria tá em alta. Demanda só aumenta.',
  },
  {
    icon: <BarChart className="h-8 w-8 text-accent" />,
    title: 'Margem de Lucro Atraente',
    description: 'Receita barata com lucro de até 200% por unidade.',
  },
  {
    icon: <Heart className="h-8 w-8 text-accent" />,
    title: 'Satisfação Pessoal',
    description: 'Faça doces lindos e encante com sabor e visual.',
  },
  {
    icon: <Users className="h-8 w-8 text-accent" />,
    title: 'Aprenda com Outras Profissionais',
    description: 'Receitas validadas por quem vive de confeitaria.',
  },
];

export default function Motives() {
  return (
    <section id="motives" className="py-12 sm:py-20 lg:py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight uppercase sm:text-4xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Motivos para você adquirir os <span className="text-accent">Receitas Práticas</span>
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {motives.map((motive, index) => (
            <Card key={index} className="bg-card shadow-lg border-l-4 border-accent">
              <CardHeader className="flex-row items-center gap-4 space-y-0">
                <div className="flex-shrink-0">{motive.icon}</div>
                <CardTitle className="text-lg font-bold">{motive.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{motive.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
