import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function FinalCTA() {
  return (
    <section className="bg-gradient-to-b from-[#ffeef8] to-[#fce5f3] py-12 sm:py-16 text-center">
      <div className="container px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
          O cupom aplicado só é válido{' '}
          <span className="bg-[#ffe564] px-2 py-1 rounded-md">HOJE!</span>
        </h2>
        <p className="mt-3 text-base text-gray-600">
          Depois disso, o preço volta ao normal e você perde esta oportunidade única!
        </p>

        <Card className="max-w-md mx-auto mt-10 p-6 sm:p-8 shadow-xl">
          <CardContent className="p-0">
            <p className="text-muted-foreground line-through">De R$97</p>
            <h3 className="text-4xl font-bold text-[#ff007a] my-2">
              Por apenas R$10
            </h3>
            <p className="text-sm text-gray-600">
              Pagamento único, acesso vitalício
            </p>
            <a href="https://pay.cakto.com.br/5yuat7h_513436">
              <Button size="lg" className="mt-6 w-full bg-[#4CAF50] text-white hover:bg-[#4CAF50]/90 font-bold h-12 text-xs sm:text-base sm:h-12 px-2">
                QUERO APRENDER E LUCRAR COM DOCES SEM FOGO!
              </Button>
            </a>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
