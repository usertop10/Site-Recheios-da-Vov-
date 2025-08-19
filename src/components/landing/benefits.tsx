import { Button } from '@/components/ui/button';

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
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
            O que você vai <span style={{ color: '#FF007F' }}>conquistar</span> com o Receitas Práticas
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 max-w-3xl mx-auto">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start gap-4">
              <span className="text-3xl">✅</span>
              <p className="text-xl text-muted-foreground">{benefit}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center px-4 sm:px-0 flex justify-center">
            <a href="https://pay.cakto.com.br/5yuat7h_513436">
                <Button size="lg" className="bg-[#00C851] text-white hover:bg-[#00C851]/90 text-xs sm:text-lg h-10 sm:h-14 px-4 sm:px-8 shadow-lg font-bold uppercase w-full max-w-md">
                    QUERO TER MINHA INDEPENDÊNCIA FINANCEIRA
                </Button>
            </a>
        </div>
      </div>
    </section>
  );
}
