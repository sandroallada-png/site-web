'use client';
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Autoplay from 'embla-carousel-autoplay';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { Skeleton } from '@/components/ui/skeleton';
import type { CarouselItem as CarouselItemType } from '@/lib/types';
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, getDocs, type Firestore } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

const buttonLabels = ['Voir', 'Tester', 'Acheter'];

export function MiniCarouselSection() {
  const plugin = useRef(Autoplay({ delay: 2500, stopOnInteraction: false, stopOnMouseEnter: true }));
  const [firestore, setFirestore] = useState<Firestore | null>(null);
  const [carouselItems, setCarouselItems] = useState<CarouselItemType[]>([]);
  const [isLoadingCarousel, setIsLoadingCarousel] = useState(true);

  useEffect(() => {
    if (getApps().length === 0) {
      try {
        initializeApp(firebaseConfig);
      } catch(e) {
        console.error(e)
      }
    }
    setFirestore(getFirestore());
  }, []);

  useEffect(() => {
    if (!firestore) return;

    async function fetchCarouselItems() {
      setIsLoadingCarousel(true);
      try {
        const itemsCollectionRef = collection(firestore as Firestore, 'carouselItems');
        const itemsSnapshot = await getDocs(itemsCollectionRef);
        if (itemsSnapshot.empty) {
           // Fallback to static data if firestore is empty
           const { PlaceHolderImages } = await import('@/lib/placeholder-images');
           const staticItems = PlaceHolderImages.filter(img => img.id.startsWith('carousel-')).map(img => ({
               id: img.id,
               imageUrl: img.imageUrl,
               title: img.description,
               link: '/register',
               imageHint: img.imageHint
           }));
           setCarouselItems(staticItems);
        } else {
            const itemsList = itemsSnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as CarouselItemType));
            setCarouselItems(itemsList);
        }
      } catch (error) {
        console.error("Failed to fetch carousel items, using fallback:", error);
         // Fallback to static data on error
         const { PlaceHolderImages } = await import('@/lib/placeholder-images');
         const staticItems = PlaceHolderImages.filter(img => img.id.startsWith('carousel-')).map(img => ({
             id: img.id,
             imageUrl: img.imageUrl,
             title: img.description,
             link: '/register',
             imageHint: img.imageHint
         }));
         setCarouselItems(staticItems);
      } finally {
        setIsLoadingCarousel(false);
      }
    }
    
    fetchCarouselItems();
  }, [firestore]);

  return (
    <section className="overflow-hidden border-b bg-card/20">
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        opts={{
          align: 'start',
          loop: true,
        }}
      >
        <CarouselContent className="-ml-1">
          {isLoadingCarousel ? (
             Array.from({ length: 7 }).map((_, index) => (
                <CarouselItem key={index} className="basis-1/2 pl-1 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6">
                    <Skeleton className="aspect-[4/3] w-full" />
                </CarouselItem>
             ))
          ) : (
            carouselItems.map((item, index) => (
              <CarouselItem
                key={item.id}
                className="group basis-1/2 pl-1 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={item.imageUrl}
                    alt={item.title || 'Carousel image'}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16.6vw"
                    className="object-cover transition-transform duration-300 md:group-hover:scale-105"
                    data-ai-hint={item.imageHint || 'food promotion'}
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
                      <Link href={item.link || "/register"}>{buttonLabels[index % buttonLabels.length]}</Link>
                    </Button>
                  </div>
                </div>
              </CarouselItem>
            ))
          )}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
