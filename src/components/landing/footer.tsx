import Link from 'next/link';
import { BookHeart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BookHeart className="h-5 w-5 text-primary" />
            <span className="font-bold text-base">EasyFill Recipe Book</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; 2024 EasyFill. All Rights Reserved.
          </p>
          <nav className="flex gap-4" aria-label="Footer navigation">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Legal Notice</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
