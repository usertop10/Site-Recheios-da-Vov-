import { Button } from '@/components/ui/button';
import Image from 'next/image';
import SectionTitle from './section-title';

const beforePoints = [
  'Insegura financeiramente',
  'Sem renda própria',
  'Dependente dos outros',
  'Sem perspectiva de crescimento',
  'Autoestima baixa',
];

const afterPoints = [
  'Empreendedora com renda própria',
  'Vendendo via WhatsApp',
  'Independência financeira',
  'Reconhecimento pelos doces',
  'Autoestima renovada',
];

export default function BeforeAfter() {
  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-primary/10">
      <div className="container">
        <SectionTitle
          title={
            <span className="bg-primary/80 px-8 py-2 rounded-md inline-block uppercase">
              Veja como a vida das mulheres mudou com Recheios da Vovó
            </span>
          }
          className="text-3xl tracking-tight sm:text-4xl font-bold"
          containerClassName="max-w-3xl"
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden rounded-2xl shadow-2xl border">
          {/* Antes */}
          <div className="bg-[#F9E7EA] p-6 sm:p-10 flex flex-col items-center text-center">
            <h3 className="text-2xl font-bold text-muted-foreground">ANTES</h3>
            <Image
              src="https://i.imgur.com/dTOWTR9.png"
              alt="Mulher antes do curso"
              width={150}
              height={150}
              data-ai-hint="sad woman"
              className="rounded-full my-6 aspect-square object-cover border-4 border-primary shadow-lg"
            />
            <ul className="space-y-3 text-left">
              {beforePoints.map((point, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="text-2xl">❌</span>
                  <span className="text-muted-foreground text-lg">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Depois */}
          <div className="bg-green-100 p-6 sm:p-10 flex flex-col items-center text-center">
            <h3 className="text-2xl font-bold text-green-800">DEPOIS</h3>
            <Image
              src="https://i.imgur.com/RzCLWQN.png"
              alt="Mulher depois do curso, feliz e com doces"
              width={150}
              height={150}
              data-ai-hint="happy baker"
              className="rounded-full my-6 aspect-square object-cover border-4 border-green-500 shadow-lg"
            />
            <ul className="space-y-3 text-left">
              {afterPoints.map((point, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="text-2xl">✅</span>
                  <span className="text-green-900 text-lg">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center px-4 sm:px-0 flex justify-center">
          <a href="https://pay.cakto.com.br/5yuat7h_513436" className="w-full max-w-md">
            <Button size="lg" className="bg-[#00C851] text-white hover:bg-[#00C851]/90 text-sm sm:text-lg h-12 sm:h-14 px-4 sm:px-8 shadow-lg font-bold uppercase w-full">
              QUERO MUDAR MINHA VIDA!
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
