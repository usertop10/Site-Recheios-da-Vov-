import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, XCircle } from 'lucide-react';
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
            <span className="bg-primary/80 px-8 py-2 rounded-md inline-block">
              Veja como a vida de mulheres comuns mudou com o Receitas Práticas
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
              src="https://placehold.co/400x400.png"
              alt="Mulher antes do curso"
              width={200}
              height={200}
              data-ai-hint="sad woman"
              className="rounded-full my-6 aspect-square object-cover border-4 border-white shadow-lg"
            />
            <ul className="space-y-3 text-left">
              {beforePoints.map((point, index) => (
                <li key={index} className="flex items-center gap-3">
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                  <span className="text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Depois */}
          <div className="bg-green-100 p-6 sm:p-10 flex flex-col items-center text-center">
            <h3 className="text-2xl font-bold text-green-800">DEPOIS</h3>
            <Image
              src="https://placehold.co/400x400.png"
              alt="Mulher depois do curso, feliz e com doces"
              width={200}
              height={200}
              data-ai-hint="happy baker"
              className="rounded-full my-6 aspect-square object-cover border-4 border-white shadow-lg"
            />
            <ul className="space-y-3 text-left">
              {afterPoints.map((point, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-green-900">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 text-center bg-green-500 text-white p-4 rounded-lg shadow-lg max-w-4xl mx-auto">
          <p className="font-bold text-lg">
            De insegura e sem rumo a empreendedora com renda própria
          </p>
        </div>
      </div>
    </section>
  );
}
