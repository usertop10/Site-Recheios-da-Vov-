import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function Guarantee() {
  return (
    <section className="bg-[#eafbe7] py-10 sm:py-16">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-center gap-8 text-center sm:text-left">
          <Image
            src="https://s10.aconvert.com/convert/p3r68-cdx67/aqz0w-l5mg1.jpg"
            alt="Selo de garantia 7 dias"
            width={140}
            height={140}
            className="h-auto w-36"
            data-ai-hint="guarantee seal"
          />
          <div className="flex-1 min-w-[280px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Garantia incondicional de 7 dias
            </h2>
            <p className="mt-3 text-base text-gray-700">
              Se por qualquer motivo você não gostar do curso ou sentir que não está funcionando para você, basta enviar um email e devolvemos <strong>100% do seu dinheiro</strong>. Sem perguntas, sem burocracia.
            </p>
            <p className="mt-2 font-semibold text-[#13b13b]">
              Zero risco para você experimentar!
            </p>
            <a href="#checkout">
              <Button size="lg" className="mt-5 bg-[#4CAF50] text-white hover:bg-[#4CAF50]/90 font-bold h-12 px-6">
                QUERO APROVEITAR A GARANTIA E COMEÇAR
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
