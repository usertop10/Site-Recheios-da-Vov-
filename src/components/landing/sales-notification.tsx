'use client';

import { CheckCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

const names = ["Maria S.", "João P.", "Ana C.", "Luiza F.", "Carlos A.", "Mariana L.", "Fernanda O.", "Rafael G."];
const cities = ["São Paulo, SP", "Rio de Janeiro, RJ", "Belo Horizonte, MG", "Salvador, BA", "Fortaleza, CE", "Curitiba, PR"];

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function SalesNotification() {
  const [isVisible, setIsVisible] = useState(false);
  const [notification, setNotification] = useState({ name: '', city: '' });

  useEffect(() => {
    const showNotification = () => {
      setNotification({ name: getRandomItem(names), city: getRandomItem(cities) });
      setIsVisible(true);
      setTimeout(() => {
        setIsVisible(false);
      }, 3000); // Fica visível por 3 segundos
    };

    const interval = setInterval(showNotification, 20000); // Mostra uma notificação a cada 20 segundos

    // Mostra a primeira notificação após um pequeno atraso
    const initialTimeout = setTimeout(showNotification, 7000);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimeout);
    };
  }, []);

  return (
    <div
      className={`fixed top-20 right-4 z-50 rounded-lg bg-card text-card-foreground shadow-lg p-1 sm:p-2 flex items-center gap-2 sm:gap-3 transition-transform duration-500 ${
        isVisible ? 'translate-x-0' : 'translate-x-[calc(100%+2rem)]'
      }`}
    >
      <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 flex-shrink-0" />
      <div>
        <p className="font-bold text-xs sm:text-sm">{notification.name}</p>
        <p className="text-[10px] sm:text-xs text-muted-foreground">
          De {notification.city} acabou de comprar!
        </p>
      </div>
    </div>
  );
}
