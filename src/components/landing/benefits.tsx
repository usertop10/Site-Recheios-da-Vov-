import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const benefits = [
  'Ganhos de até R$3.735/mês com receitas simples',
  'Não precisa saber cozinhar nem ter experiência',
  'Ingredientes baratos e acessíveis',
  'Receita testada por mais de 18 mil alunas',
  'Suporte direto para dúvidas',
  'Bônus: ideias para embalar e vender mais',
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-12 sm:py-20 lg:py-24 bg-primary/10">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
            O que você vai <span style={{ color: '#FF69B4' }}>conquistar</span> com o Receitas Práticas
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 max-w-3xl mx-auto">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start gap-3">
              <Check className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
              <p className="text-base text-muted-foreground">{benefit}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
            <a href="#checkout">
                <Button size="lg" className="bg-[#00C851] text-white hover:bg-[#00C851]/90 text-lg h-14 px-8 shadow-lg font-bold uppercase">
                    QUERO TER MINHA INDEPENDÊNCIA FINANCEIRA
                </Button>
            </a>
        </div>
      </div>
    </section>
  );
}
