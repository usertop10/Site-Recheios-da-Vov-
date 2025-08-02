import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

export default function CTA() {
  return (
    <section id="checkout" className="py-12 sm:py-20 lg:py-24 bg-primary/10">
      <div className="container">
        <Card className="max-w-2xl mx-auto bg-card shadow-2xl">
          <CardHeader className="text-center p-6">
            <CardTitle className="text-3xl font-bold font-headline">Get Instant Access</CardTitle>
            <CardDescription className="text-lg mt-2">
              Start creating incredible no-bake fillings today!
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-5xl font-bold my-4">
                $19.99
                <span className="text-sm font-normal text-muted-foreground"> / one-time purchase</span>
              </p>
            </div>
            <ul className="space-y-3 my-6">
              <li className="flex items-center gap-3">
                <Check className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-muted-foreground">50+ unique no-bake recipes</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-muted-foreground">Instant PDF download</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-muted-foreground">Lifetime access to updates</span>
              </li>
            </ul>
            <a href="#" className="w-full">
              <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg h-12 shadow-lg">
                Get It Now
              </Button>
            </a>
            <p className="text-xs text-muted-foreground text-center mt-4">
              Secure payment. 100% satisfaction guarantee.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
