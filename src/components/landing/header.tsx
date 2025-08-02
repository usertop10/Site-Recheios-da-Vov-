import { Button } from '@/components/ui/button';
import { BookHeart } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-10 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:top-[52px]">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <BookHeart className="h-6 w-6 text-primary" />
          <span className="hidden sm:inline">Receitas Práticas</span>
        </Link>
      </div>
    </header>
  );
}
