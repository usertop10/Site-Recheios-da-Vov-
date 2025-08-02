'use client';
import { useState, useEffect } from 'react';

export default function ScarcityBanner() {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 5, seconds: 0 });

  useEffect(() => {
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
        return prevTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time: number) => time.toString().padStart(2, '0');

  return (
    <div className="sticky top-0 z-50 w-full bg-accent text-accent-foreground text-center py-4 px-4">
      <p className="text-sm sm:text-base font-bold">
        CUPOM DE DESCONTO APLICADO — VÁLIDO ATÉ HOJE 01/08/2025 🔥 | OFERTA ACABA EM {timeLeft.hours > 0 && `${formatTime(timeLeft.hours)}:`}{formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
      </p>
    </div>
  );
}
