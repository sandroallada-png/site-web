
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import PlaceHolderImagesData from '@/lib/placeholder-images.json';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Leaf, Flame, UtensilsCrossed, MapPin, Search, BookOpenCheck, Loader2, Info } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '@/components/icons';
import { Input } from '@/components/ui/input';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { useRef, useMemo } from 'react';
import { Header } from '@/components/layout/header';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Promotion, Publication } from '@/lib/types';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';


const placeholderImages = PlaceHolderImagesData.placeholderImages;
const marketProducts = placeholderImages.filter(p => p.id.startsWith('market-'));
const freshProducts = marketProducts.filter(p => p.category === 'fresh');
const spices = marketProducts.filter(p => p.category === 'spices');
const preparedMeals = marketProducts.filter(p => p.category === 'prepared');
const restaurants = marketProducts.filter(p => p.category === 'restaurant');
const staticRecipesAndGuides = marketProducts.filter(p => p.category === 'recipe' || p.category === 'guide');
const miniCarouselItems = placeholderImages.filter(p => p.id.startsWith('carousel-'));
const buttonLabels = ['Voir', 'Tester', 'Acheter'];

export default function MarketPage() {
  const plugin = useRef(Autoplay({ delay: 2500, stopOnInteraction: false, stopOnMouseEnter: true }));
  const promoPlugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true }));

  const firestore = useFirestore();

  // Fetch active promotions
  const promotionsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'promotions') : null, [firestore]);
  const activePromotionsQuery = useMemoFirebase(
    () => promotionsCollectionRef ? query(promotionsCollectionRef, where('isActive', '==', true)) : null,
    [promotionsCollectionRef]
  );
  const { data: promoCarouselItems, loading: isLoadingPromos } = useCollection<Promotion>(activePromotionsQuery);

  // Fetch approved publications
  const publicationsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'publications') : null, [firestore]);
  const approvedPublicationsQuery = useMemoFirebase(
    () => publicationsCollectionRef ? query(publicationsCollectionRef, where('status', '==', 'approved')) : null,
    [publicationsCollectionRef]
  );
  const { data: approvedPublications, loading: isLoadingPublications } = useCollection<Publication>(approvedPublicationsQuery);
  
  const allRecipesAndGuides = useMemo(() => {
    const dynamicItems = approvedPublications?.map(p => ({
        id: p.id,
        title: p.title,
        description: p.description,
        imageUrl: p.imageUrl,
        imageHint: "user content",
        price: p.price,
        category: p.category
    })) || [];
    const staticItems = staticRecipesAndGuides.map(p => ({
        id: p.id,
        title: p.title || '',
        description: p.description,
        imageUrl: p.imageUrl,
        imageHint: p.imageHint,
        price: p.price,
        category: p.category
    }));
    return [...staticItems, ...dynamicItems];
  }, [approvedPublications]);


  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-body">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 pt-6">
            <Alert variant="default" className="bg-yellow-100 border-yellow-200 text-yellow-800 dark:bg-yellow-900/50 dark:border-yellow-800/50 dark:text-yellow-300 [&>svg]:text-yellow-600 dark:[&>svg]:text-yellow-400">
              <Info className="h-4 w-4" />
              <AlertTitle>Maquette en cours</AlertTitle>
              <AlertDescription>
                Cette section est une maquette et sera bientôt disponible. Revenez plus tard !
              </AlertDescription>
            </Alert>
        </div>
        <section className="w-full py-12 md:py-20 lg:py-24 bg-primary/5">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              My Cook Market
            </h1>
            <p className="mx-auto mt-4 max-w-[600px] text-lg text-muted-foreground md:text-xl">
              Les meilleurs ingrédients et plats préparés, sélectionnés pour vous par nos experts.
            </p>
          </div>
        </section>

        <section className="overflow-hidden border-b py-4">
              <Carousel
                plugins={[promoPlugin.current]}
                className="w-full"
                opts={{
                  align: 'start',
                  loop: true,
                }}
              >
                <CarouselContent className="-ml-1">
                  {promoCarouselItems && promoCarouselItems.map((item) => (
                    <CarouselItem
                      key={item.id}
                      className="group basis-full pl-1 sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                    >
                      <Link href={item.link || '#'} target="_blank" rel="noopener noreferrer" className="block relative aspect-video w-full">
                         <Image
                            src={item.imageUrl}
                            alt={item.title}
                            fill
                            className="object-cover"
                          />
                           <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 p-4 text-center">
                            <h3 className="text-xl font-bold text-white shadow-lg md:text-2xl">
                              {item.title}
                            </h3>
                            <Button
                              variant="secondary"
                              size="sm"
                              className="mt-4"
                            >
                              J'en profite
                            </Button>
                          </div>
                      </Link>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </section>

        <section className="w-full py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mb-12">
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Rechercher un produit, une recette, un restaurant..." className="w-full rounded-full bg-muted pl-10 py-6 text-base" />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" className="rounded-full">Types de plat</Button>
                <Button variant="outline" className="rounded-full">Vegan</Button>
                <Button variant="outline" className="rounded-full">Fruits</Button>
                <Button variant="outline" className="rounded-full">Légumes</Button>
                <Button variant="outline" className="rounded-full">Viandes</Button>
                <Button variant="outline" className="rounded-full">Épices</Button>
                <Button variant="outline" className="rounded-full">Recettes</Button>
                <Button variant="outline" className="rounded-full">Guides</Button>
                <Button variant="outline" className="rounded-full">Bio</Button>
                <Button variant="outline" className="rounded-full">Promo</Button>
                <Button variant="outline" className="rounded-full">À livrer</Button>
                <Button variant="outline" className="rounded-full">Restaurants</Button>
              </div>
            </div>


            {/* Produits Frais */}
            <nav className="mb-16">
              <div className="mb-8 flex items-center gap-3">
                 <Leaf className="h-7 w-7 text-primary"/>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                  Produits Frais
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {freshProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </nav>

            <Separator className="my-16"/>

            {/* Épices et Condiments */}
            <nav className="mb-16">
               <div className="mb-8 flex items-center gap-3">
                 <Flame className="h-7 w-7 text-primary"/>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                  Épices et Condiments
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {spices.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </nav>

            <section className="overflow-hidden border-y my-16 py-4 bg-card/20">
              <Carousel
                plugins={[plugin.current]}
                className="w-full"
                opts={{
                  align: 'start',
                  loop: true,
                }}
              >
                <CarouselContent className="-ml-1">
                  {miniCarouselItems.map((item, index) => (
                    <CarouselItem
                      key={item.id}
                      className="group basis-1/2 pl-1 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
                    >
                      <div className="relative aspect-[4/3] w-full">
                         <Image
                            src={item.imageUrl}
                            alt={item.description}
                            fill
                            className="object-cover transition-transform duration-300 md:group-hover:scale-105"
                            data-ai-hint={item.imageHint}
                          />
                           <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-black/60 via-black/20 to-transparent p-2 text-center transition-opacity duration-300 opacity-100 sm:opacity-0 sm:group-hover:from-black/70 sm:group-hover:via-black/30 sm:group-hover:opacity-100">
                            {item.title && (
                              <p className="text-xs font-bold text-white md:translate-y-2 md:transition-all md:duration-300 md:group-hover:translate-y-0">
                                {item.title}
                              </p>
                            )}
                            <Button
                              variant="secondary"
                              size="sm"
                              className="mt-2 h-8 md:translate-y-2 md:transition-all md:duration-300 md:group-hover:translate-y-0"
                              asChild
                            >
                              <Link href="https://app.mycookflex.com/login">{buttonLabels[index % buttonLabels.length]}</Link>
                            </Button>
                          </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </section>


             {/* Recettes et Guides */}
            <nav className="mb-16">
               <div className="mb-8 flex items-center gap-3">
                 <BookOpenCheck className="h-7 w-7 text-primary"/>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                  Nos Recettes et Guides
                </h2>
              </div>
              {isLoadingPublications ? (
                <div className="flex justify-center items-center h-32">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {allRecipesAndGuides.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </nav>
            
            <Separator className="my-16"/>

            {/* Plats Préparés */}
            <nav className="mb-16">
               <div className="mb-8 flex items-center gap-3">
                 <UtensilsCrossed className="h-7 w-7 text-primary"/>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                  Plats Préparés à Livrer
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {preparedMeals.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </nav>

            <Separator className="my-16"/>

            {/* Restaurants */}
            <nav>
               <div className="mb-8 flex items-center gap-3">
                 <MapPin className="h-7 w-7 text-primary"/>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                  Restaurants Autour de Vous
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {restaurants.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </nav>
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

interface ProductCardProps {
  product: {
    id: string;
    title?: string;
    description: string;
    imageUrl: string;
    imageHint: string;
    price?: string;
    category?: string;
  };
}

function ProductCard({ product }: ProductCardProps) {
  const isAction = product.category === 'restaurant' || product.category === 'guide' || (product.category === 'recipe' && !product.price);
  const actionText = product.price ? "Ajouter" : (isAction ? "Ouvrir" : "Découvrir");
  const showCartIcon = product.price && product.price !== 'Gratuit' && product.category !== 'recipe' && product.category !== 'guide';

  return (
    <Card className="overflow-hidden shadow-lg transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col group">
      <CardHeader className="p-0">
        <div className="relative aspect-square w-full">
          <Image
            src={product.imageUrl}
            alt={product.description}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={product.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="mb-1 text-lg">{product.title || 'Produit'}</CardTitle>
        <CardDescription className="text-sm">{product.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-bold text-primary">{product.price}</p>
          <Button variant="default" size="sm" asChild>
             <Link href="https://app.mycookflex.com/login">
                {showCartIcon ? <ShoppingCart className="mr-2 h-4 w-4" /> : null}
                {actionText}
             </Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}

    