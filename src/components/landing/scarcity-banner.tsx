'use client';
import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function ScarcityBanner() {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 5, seconds: 0 });
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    // Define a data atual no cliente para evitar problemas de hidratação
    setCurrentDate(format(new Date(), "dd/MM/yyyy", { locale: ptBR }));

    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime.seconds > 0) {
          return { ...prevTime, seconds: prevTime.seconds - 1 };
        }
        if (prevTime.minutes > 0) {
          return { ...prevTime, minutes: prevTime.minutes - 1, seconds: 59 };
        }
        if (prevTime.hours > 0) {
          return { hours: prevTime.hours - 1, minutes: 59, seconds: 59 };
        }
        // Para o timer e atualiza o estado
        clearInterval(timer);
        setIsTimeUp(true);
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time: number) => time.toString().padStart(2, '0');

  return (
    <div className="w-full bg-accent text-accent-foreground text-center px-4 flex items-center justify-center h-16" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <p className="text-sm sm:text-base font-bold">
        {isTimeUp ? (
          'FINALIZE A COMPRA PARA GARANTIR O CUPOM'
        ) : (
          `CUPOM DE DESCONTO APLICADO — VÁLIDO ATÉ HOJE ${currentDate} 🔥 | OFERTA ACABA EM ${timeLeft.hours > 0 ? `${formatTime(timeLeft.hours)}:` : ''}${formatTime(timeLeft.minutes)}:${formatTime(timeLeft.seconds)}`
        )}
      </p>
    </div>
  );
}
