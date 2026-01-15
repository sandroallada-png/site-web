
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Logo } from '@/components/icons';
import { Users, Heart, Lightbulb, ChefHat } from 'lucide-react';
import Image from 'next/image';
import PlaceHolderImagesData from '@/lib/placeholder-images.json';
import { Header } from '@/components/layout/header';

const placeholderImages = PlaceHolderImagesData.placeholderImages;
const featureImage = placeholderImages.find(p => p.id === 'feature-1');

export default function AboutPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-body">
      <Header />

      <main className="flex-1">
        <section className="w-full py-20 md:py-32 bg-primary/5">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Notre mission
            </h1>
            <p className="mx-auto mt-4 max-w-[700px] text-lg text-muted-foreground md:text-xl">
              Rendre l'alimentation saine et l'organisation des repas simples, intelligentes et accessibles à tous, que vous soyez seul ou en couple.
            </p>
          </div>
        </section>

        <section className="w-full py-16 md:py-24">
          <div className="container mx-auto grid grid-cols-1 gap-12 px-4 md:grid-cols-2 md:gap-16">
            <div className="space-y-6">
              <h2 className="font-headline text-3xl font-bold tracking-tighter">
                Pourquoi My Cook Flex ?
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  "On mange quoi ce soir ?" Cette question, en apparence anodine, est une source de stress quotidien pour des millions de personnes. La charge mentale liée à la planification des repas, aux courses, et à la préparation pèse lourd, surtout dans la vie de couple où les goûts et les objectifs de chacun doivent être conciliés.
                </p>
                <p>
                  My Cook Flex est né de ce constat. Nous avons vu une véritable demande pour une solution qui ne se contente pas de proposer des recettes, mais qui réinvente l'organisation des repas. Notre ambition est de libérer votre esprit pour que vous puissiez vous concentrer sur l'essentiel : profiter de moments savoureux et atteindre vos objectifs de bien-être, sans friction.
                </p>
                <p>
                  Grâce à notre technologie, nous créons des plans de repas personnalisés qui évoluent avec vous, que vous souhaitiez perdre du poids, prendre de la masse musculaire ou simplement manger plus sainement. Pour les couples, notre plateforme fusionne les profils pour générer un calendrier de repas commun, respectueux des préférences et contraintes de chacun.
                </p>
              </div>
            </div>
             {featureImage && (
              <div className="relative h-80 w-full overflow-hidden rounded-lg shadow-lg md:h-full">
                <Image
                  src={featureImage.imageUrl}
                  alt={featureImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={featureImage.imageHint}
                />
              </div>
            )}
          </div>
        </section>
        
        <section className="w-full bg-muted/30 py-16 md:py-24">
            <div className="container mx-auto px-4">
                 <div className="mx-auto mb-16 max-w-2xl text-center">
                   <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                    Nos Valeurs Fondamentales
                  </h2>
                  <p className="mt-4 text-muted-foreground">
                    Ce qui nous guide chaque jour pour vous offrir la meilleure expérience possible.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-primary/50 bg-background">
                            <Lightbulb className="h-8 w-8 text-primary"/>
                        </div>
                        <h3 className="mb-2 text-xl font-bold">Innovation</h3>
                        <p className="text-muted-foreground">Utiliser la technologie pour résoudre des problèmes réels et simplifier la vie quotidienne.</p>
                    </div>
                     <div className="flex flex-col items-center text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-primary/50 bg-background">
                            <Heart className="h-8 w-8 text-primary"/>
                        </div>
                        <h3 className="mb-2 text-xl font-bold">Bien-être</h3>
                        <p className="text-muted-foreground">Promouvoir une approche saine et équilibrée de la nutrition, sans privation ni culpabilité.</p>
                    </div>
                     <div className="flex flex-col items-center text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-primary/50 bg-background">
                            <Users className="h-8 w-8 text-primary"/>
                        </div>
                        <h3 className="mb-2 text-xl font-bold">Harmonie</h3>
                        <p className="text-muted-foreground">Faciliter la collaboration et réduire les tensions au sein des foyers, notamment pour les couples.</p>
                    </div>
                     <div className="flex flex-col items-center text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-primary/50 bg-background">
                            <ChefHat className="h-8 w-8 text-primary"/>
                        </div>
                        <h3 className="mb-2 text-xl font-bold">Plaisir</h3>
                        <p className="text-muted-foreground">Redécouvrir le plaisir de cuisiner et de manger grâce à des recettes variées et savoureuses.</p>
                    </div>
                </div>
            </div>
        </section>

        <section className="w-full py-16 md:py-24">
           <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter text-primary sm:text-4xl">
              Prêt à simplifier votre quotidien ?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-foreground/80">
              Rejoignez des milliers d'utilisateurs qui ont déjà transformé leur manière de s'alimenter.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="https://app.mycookflex.com/login">Commencer mon plan gratuit</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row md:px-6">
           <Logo />
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} my cook flex. Tous droits réservés.
          </p>
          <div className="flex gap-4">
            <Link href="/terms" className="text-sm hover:underline">
              Conditions
            </Link>
            <Link href="/privacy" className="text-sm hover:underline">
              Confidentialité
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

    