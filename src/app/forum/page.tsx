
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
import { MessageSquare, Users, ChefHat, Brain, BookOpen, Search, PlusCircle, Info } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { useRef } from 'react';
import { Header } from '@/components/layout/header';
import { Logo } from '@/components/icons';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Promotion } from '@/lib/types';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

const forumThreads = [
    {
        id: 'couple-1',
        category: 'couple',
        title: "Mon partenaire ne fait jamais la vaisselle, des idées ?",
        author: "Alice",
        replies: 12,
        lastReply: "il y a 2 heures"
    },
    {
        id: 'couple-2',
        category: 'couple',
        title: "Comment se mettre d'accord sur les menus de la semaine ?",
        author: "Marc",
        replies: 25,
        lastReply: "il y a 5 heures"
    },
    {
        id: 'chef-1',
        category: 'chef',
        title: "Astuce pour des œufs pochés parfaits à chaque fois !",
        author: "Chef Antoine",
        replies: 42,
        lastReply: "hier"
    },
     {
        id: 'chef-2',
        category: 'chef',
        title: "Comment bien déglacer une poêle sans tout brûler",
        author: "Juliette C.",
        replies: 18,
        lastReply: "il y a 3 jours"
    },
    {
        id: 'expert-1',
        category: 'expert',
        title: "L'importance des protéines au petit-déjeuner",
        author: "Dr. Lemoine",
        replies: 8,
        lastReply: "il y a 1 jour"
    },
     {
        id: 'expert-2',
        category: 'expert',
        title: "Manger sainement avec un budget serré : c'est possible !",
        author: "Sophie, Nutri",
        replies: 33,
        lastReply: "aujourd'hui"
    },
    {
        id: 'recipe-1',
        category: 'recipe',
        title: "Partage : Ma recette secrète de Moussaka légère",
        author: "Yanis",
        replies: 56,
        lastReply: "il y a 30 minutes"
    },
];

const coupleThreads = forumThreads.filter(t => t.category === 'couple');
const chefThreads = forumThreads.filter(t => t.category === 'chef');
const expertThreads = forumThreads.filter(t => t.category === 'expert');
const recipeThreads = forumThreads.filter(t => t.category === 'recipe');


export default function ForumPage() {
  const promoPlugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true }));
  const firestore = useFirestore();
  const promotionsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'promotions') : null, [firestore]);
  const activePromotionsQuery = useMemoFirebase(
    () => promotionsCollectionRef ? query(promotionsCollectionRef, where('isActive', '==', true)) : null,
    [promotionsCollectionRef]
  );
  const { data: promoCarouselItems, loading: isLoadingPromos } = useCollection<Promotion>(activePromotionsQuery);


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
              Le Forum My Cook Flex
            </h1>
            <p className="mx-auto mt-4 max-w-[600px] text-lg text-muted-foreground md:text-xl">
              Un espace pour partager, apprendre et grandir ensemble.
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
            <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Rechercher un sujet, un utilisateur..." className="w-full rounded-full bg-muted pl-10 py-6 text-base" />
              </div>
              <Button size="lg" className="w-full sm:w-auto" asChild>
                <Link href="https://app.mycookflex.com/login">
                  <PlusCircle className="mr-2 h-5 w-5" />
                  Nouveau Sujet
                </Link>
              </Button>
            </div>
            
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8">
              
              {/* Catégories de Forum */}
              <ForumCategory
                icon={<Users className="h-7 w-7 text-primary"/>}
                title="Problèmes de couple"
                description="Discutez des défis de la vie à deux en cuisine."
                threads={coupleThreads}
              />

              <ForumCategory
                icon={<ChefHat className="h-7 w-7 text-primary"/>}
                title="Astuces de Chefs"
                description="Apprenez les secrets des pros pour sublimer vos plats."
                threads={chefThreads}
              />

              <ForumCategory
                icon={<Brain className="h-7 w-7 text-primary"/>}
                title="Conseils d'Experts"
                description="Nos nutritionnistes et coachs répondent à vos questions."
                threads={expertThreads}
              />

              <ForumCategory
                icon={<BookOpen className="h-7 w-7 text-primary"/>}
                title="Partage de Recettes"
                description="Échangez vos meilleures créations culinaires."
                threads={recipeThreads}
              />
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

interface ForumCategoryProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  threads: {
    id: string;
    title: string;
    author: string;
    replies: number;
    lastReply: string;
  }[];
}

function ForumCategory({ icon, title, description, threads }: ForumCategoryProps) {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-4">
          {icon}
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {threads.map((thread) => (
          <div key={thread.id} className="group flex items-start gap-4">
            <Avatar>
              <AvatarFallback>{thread.author.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Link href="#" className="font-semibold text-foreground hover:underline">
                {thread.title}
              </Link>
              <p className="text-sm text-muted-foreground">
                par {thread.author}
              </p>
            </div>
            <div className="text-right text-sm text-muted-foreground">
                <div className="flex items-center gap-1 justify-end">
                    <MessageSquare className="h-4 w-4" />
                    <span>{thread.replies}</span>
                </div>
                <p>{thread.lastReply}</p>
            </div>
          </div>
        ))}
      </CardContent>
      <CardFooter>
          <Button variant="outline" className="w-full" asChild>
              <Link href="#">Voir plus</Link>
          </Button>
      </CardFooter>
    </Card>
  )
}

    