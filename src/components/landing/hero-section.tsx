'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { placeholderImages as PlaceHolderImages } from '@/lib/placeholder-images.json';

const animatedHeadlines = [
  "qui prépare aujourd'hui?",
  "on mange quoi aujourd'hui?",
];

const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

export function HeroSection() {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setIsFadingOut(true);
      setTimeout(() => {
        setHeadlineIndex((prevIndex) => (prevIndex + 1) % animatedHeadlines.length);
        setIsFadingOut(false);
      }, 500); // Duration of fade-out animation
    }, 3000); // Time each headline is visible

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full py-20 md:py-32 lg:py-40">
      <div className="container mx-auto px-4 text-center">
         <Badge variant="default" className="mb-4 text-sm font-semibold">
            Votre Coach Alimentaire Personnel
        </Badge>
        <h1 className={cn(
            "font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl min-h-[80px] sm:min-h-[100px] md:min-h-[120px] transition-opacity duration-500",
            isFadingOut ? 'opacity-0' : 'opacity-100'
        )}>
            {animatedHeadlines[headlineIndex]}
        </h1>
        <p className="mx-auto mt-6 max-w-[700px] text-lg text-muted-foreground md:text-xl">
          Laissez notre outil créer des plans de repas sur mesure, générer vos listes de courses et vous aider à atteindre vos objectifs de bien-être.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/register">Démarrez votre essai gratuit</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
             <Link href="#features">Découvrir les fonctionnalités</Link>
          </Button>
        </div>
      </div>
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="-z-10 object-cover opacity-10"
          data-ai-hint={heroImage.imageHint}
        />
      )}
    </section>
  );
}
