'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionTitle from './section-title';

const faqs = [
  {
    question: 'Eu nunca fiz doces. Consigo mesmo assim?',
    answer: 'Sim! As receitas são passo a passo, com vídeo e instruções simples. Foram desenvolvidas especialmente para iniciantes. Você não precisa de experiência prévia - só seguir o que ensinamos!',
  },
  {
    question: 'Recebo algo físico?',
    answer: 'Não. Tudo é 100% digital e entregue por e-mail e WhatsApp. Você terá acesso imediato após a confirmação do pagamento, podendo começar no mesmo dia!',
  },
  {
    question: 'Preciso de ingredientes caros?',
    answer: 'Não! As receitas usam ingredientes baratos e fáceis de achar em qualquer mercado. A ideia é que você tenha alta margem de lucro com baixo investimento inicial.',
  },
  {
    question: 'Em quanto tempo começo a vender?',
    answer: 'Muitas alunas começam em até 3 dias após acessar as receitas. O tempo depende apenas de você organizar os ingredientes e começar a produzir!',
  },
  {
    question: 'Tem garantia?',
    answer: 'Sim! Oferecemos garantia incondicional de 7 dias. Se não gostar ou achar que não funciona para você, devolvemos 100% do seu dinheiro sem pergunta',
  },
  {
    question: 'Como vou receber o material?',
    answer: 'Após a confirmação do pagamento, você receberá um e-mail com todos os acessos e também será adicionada em nosso grupo de WhatsApp com suporte exclusivo.',
  },
  {
    question: 'Funciona em qualquer cidade?',
    answer: 'Sim! As receitas funcionam em qualquer lugar do Brasil. Os ingredientes são comuns e as técnicas de venda pelo WhatsApp servem para qualquer região.',
  },
  {
    question: 'Preciso ter WhatsApp Business?',
    answer: 'Não é obrigatório, mas recomendamos. Você pode começar com o WhatsApp comum e depois migrar para o Business conforme seu negócio cresce.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 sm:py-20 lg:py-24">
        <div className="container max-w-4xl">
            <SectionTitle
                title={
                  <span className="bg-primary/80 px-4 sm:px-8 py-2 rounded-md inline-block">
                    Tem dúvidas? A gente responde!
                  </span>
                }
                subtitle="Veja as perguntas mais frequentes de nossas alunas"
                className="text-3xl font-bold text-center mb-2"
                containerClassName="mb-10"
            />
            <div className="bg-card rounded-2xl shadow-lg divide-y">
                {faqs.map((faq, index) => (
                <div key={index}>
                    <button
                    onClick={() => toggle(index)}
                    className="flex items-center justify-between w-full px-6 py-5 text-left text-card-foreground font-medium hover:bg-muted/50"
                    >
                    {faq.question}
                    <ChevronDown
                        className={`transition-transform duration-300 ${
                        openIndex === index ? 'rotate-180' : 'rotate-0'
                        }`}
                    />
                    </button>
                    <AnimatePresence>
                    {openIndex === index && (
                        <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                        >
                        <div className="px-6 pb-5 text-muted-foreground">
                            {faq.answer}
                        </div>
                        </motion.div>
                    )}
                    </AnimatePresence>
                </div>
                ))}
            </div>
        </div>
    </section>
  );
}
