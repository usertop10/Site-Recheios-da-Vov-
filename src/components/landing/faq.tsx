'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionTitle from './section-title';

const faqs = [
  {
    question: 'Eu nunca fiz doces. Consigo mesmo assim?',
    answer: 'Sim! O curso é totalmente passo a passo, mesmo para iniciantes.',
  },
  {
    question: 'Recebo algo físico?',
    answer: 'Não. Todo o conteúdo é digital e entregue por e-mail.',
  },
  {
    question: 'Preciso de ingredientes caros?',
    answer: 'Não! As receitas são pensadas para usar ingredientes acessíveis.',
  },
  {
    question: 'Em quanto tempo começo a vender?',
    answer: 'Você pode começar em poucos dias, logo após estudar o conteúdo.',
  },
  {
    question: 'Tem garantia?',
    answer: 'Sim! Você tem 7 dias de garantia para testar o conteúdo.',
  },
  {
    question: 'Como vou receber o material?',
    answer: 'Por e-mail, assim que o pagamento for confirmado.',
  },
  {
    question: 'Funciona em qualquer cidade?',
    answer: 'Sim! O curso é digital e pode ser feito de qualquer lugar.',
  },
  {
    question: 'Preciso ter WhatsApp Business?',
    answer: 'Não é obrigatório, mas recomendamos para organizar suas vendas.',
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
                title="Tem dúvidas? A gente responde!"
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
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-6 pb-5 text-muted-foreground"
                        >
                        {faq.answer}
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