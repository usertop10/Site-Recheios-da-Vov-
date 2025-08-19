import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

export default function CTA() {
  return (
    <section id="checkout" className="py-12 sm:py-20 lg:py-24 bg-primary/10">
      <div className="container">
        <Card className="max-w-2xl mx-auto bg-card shadow-2xl">
          <CardHeader className="text-center p-6">
            <CardTitle className="text-3xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>Garanta seu Acesso Imediato</CardTitle>
            <CardDescription className="text-lg mt-2">
              Comece a criar recheios incríveis sem fogão ainda hoje!
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="text-center">
               <p className="text-muted-foreground line-through">De R$97,00</p>
              <p className="text-5xl font-bold my-2">
                Por Apenas R$19,99
              </p>
               <p className="text-sm font-normal text-muted-foreground">Pagamento único</p>
            </div>
            <ul className="space-y-3 my-6">
              <li className="flex items-center gap-3">
                <Check className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-muted-foreground">+50 receitas exclusivas sem fogão</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-muted-foreground">Download instantâneo em PDF</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-muted-foreground">Acesso vitalício às atualizações</span>
              </li>
            </ul>
            <a href="https://pay.cakto.com.br/5yuat7h_513436" className="w-full">
              <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg h-14 shadow-lg animate-pulse">
                QUERO RECEBER AGORA!
              </Button>
            </a>
            <p className="text-xs text-muted-foreground text-center mt-4">
              Pagamento seguro. Garantia de 100% de satisfação.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
