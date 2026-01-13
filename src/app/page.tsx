
'use client';
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Autoplay from 'embla-carousel-autoplay';
import {
  ListChecks,
  BotMessageSquare,
  Trophy,
  Star,
  CookingPot,
  ShoppingCart,
  Package,
  Send,
  Loader2,
  PlusCircle,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons/logo';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { partnerVideos } from '@/lib/partner-videos';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { chatAction } from '@/app/actions';
import { Header } from '@/components/layout/header';
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, getDocs, query, where, orderBy, limit, type Firestore } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';
import type { CarouselItem as CarouselItemType, Feedback, Message } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import ReactMarkdown from 'react-markdown';
import { useUser } from '@/firebase';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { FeedbackForm } from '@/components/landing/feedback-form';
import { placeholderImages as PlaceHolderImages } from '@/lib/placeholder-images.json';

const howItWorks = [
  {
    icon: <ListChecks className="h-10 w-10 text-foreground" />,
    title: 'Étape 1: Créez vos profils',
    description:
      "Que vous soyez solo ou en couple, définissez vos objectifs, régimes et goûts. Notre outil crée un plan commun ou individuel.",
  },
  {
    icon: <BotMessageSquare className="h-10 w-10 text-foreground" />,
    title: 'Étape 2: Partagez votre calendrier',
    description:
      "Recevez chaque semaine des recettes adaptées. Le calendrier de cuisine partagé simplifie l'organisation des repas à deux.",
  },
  {
    icon: <Trophy className="h-10 w-10 text-foreground" />,
    title: 'Étape 3: Restez motivés ensemble',
    description:
      "Suivez vos progrès, partagez vos succès et laissez notre plateforme ajuster vos plans pour vous aider à atteindre vos objectifs, seul ou en duo.",
  },
];

const partners = [
    {
        icon: <CookingPot className="h-10 w-10 text-foreground" />,
        title: 'Restaurants Partenaires',
        description: 'Mangez sainement même à l\'extérieur. Découvrez notre sélection de restaurants approuvés par nos nutritionnistes.',
        link: '/register',
        videoSrc: partnerVideos.find(v => v.id === 'restaurants')?.src ?? '',
        videoOverlayText: 'Chaud ce week-end'
    },
    {
        icon: <ShoppingCart className="h-10 w-10 text-foreground" />,
        title: 'Épiceries & Supermarchés',
        description: 'Générez votre liste de courses optimisée et faites-vous livrer les meilleurs produits frais directement chez vous.',
        link: '/register',
        videoSrc: partnerVideos.find(v => v.id === 'groceries')?.src ?? '',
        videoOverlayText: 'Promo lancée'
    },
    {
        icon: <Package className="h-10 w-10 text-foreground" />,
        title: 'Kits Repas à Cuisiner',
        description: 'Recevez chaque semaine des box avec tous les ingrédients nécessaires pour préparer vos repas en moins de 20 minutes.',
        link: '/register',
        videoSrc: partnerVideos.find(v => v.id === 'meal-kits')?.src ?? '',
        videoOverlayText: 'Nouveau Kit !'
    }
];

const staticMealSuggestions = [
    {
        id: 'static-1',
        name: 'Spaghetti Bolognaise Maison',
        category: 'Plat Quotidien',
        origin: 'Italienne',
        cookingTime: '35 min',
        description: "Un grand classique réconfortant, facile à préparer et apprécié de tous.",
        imageUrl: 'https://images.unsplash.com/photo-1605888969139-42cca4308aa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzcGFnaGV0dGllfGVufDB8fHx8MTc2NTU2Mjg3OXww&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'spaghetti bolognese'
    },
    {
        id: 'static-2',
        name: 'Salade César au Poulet Grillé',
        category: 'Healthy',
        origin: 'Mondiale',
        cookingTime: '20 min',
        description: "Une salade complète, saine et savoureuse, parfaite pour un déjeuner léger mais nourrissant.",
        imageUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        imageHint: 'chicken caesar salad'
    },
    {
        id: 'static-3',
        name: 'Curry de Poulet Coco',
        category: 'Cuisine du Monde',
        origin: 'Asiatique',
        cookingTime: '30 min',
        description: "Un plat exotique et crémeux, qui vous fera voyager le temps d'un repas.",
        imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        imageHint: 'chicken curry'
    }
];


const buttonLabels = ['Voir', 'Tester', 'Acheter'];

const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

const animatedHeadlines = [
  "qui prépare aujourd'hui?",
  "on mange quoi aujourd'hui?",
];

// Re-usable MealSuggestionCard component from the original file
function MealSuggestionCard({ imageUrl, imageHint, title, description }: {
  imageUrl: string;
  imageHint: string;
  title: string;
  description: string;
}) {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
            data-ai-hint={imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <CardTitle className="mb-2 text-xl font-headline">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardContent>
    </Card>
  );
}

// Re-usable VideoCard component from the original file
function VideoCard({ icon, title, description, link, videoSrc, videoOverlayText }: {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  videoSrc: string;
  videoOverlayText: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    videoRef.current?.play();
  };

  const handleMouseLeave = () => {
    videoRef.current?.pause();
    if(videoRef.current) videoRef.current.currentTime = 0;
  };

  return (
    <Card
      className="group overflow-hidden shadow-lg transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-1"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <CardHeader>
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            {icon}
          </div>
          <CardTitle className="text-xl pt-1">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative aspect-video overflow-hidden rounded-md">
          <video
            ref={videoRef}
            src={videoSrc}
            muted
            loop
            playsInline
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/40"></div>
           <div className="absolute bottom-2 right-2 rounded-md bg-black/50 px-2 py-1 text-xs text-white backdrop-blur-sm">
            {videoOverlayText}
          </div>
        </div>
        <CardDescription>{description}</CardDescription>
        <Button variant="link" asChild className="p-0 h-auto text-primary hover:text-primary/80">
          <Link href={link}>
            En savoir plus <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

// Re-usable Footer component from the original file
function Footer() {
  return (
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
  );
}


export default function LandingPage() {
  const plugin = useRef(Autoplay({ delay: 2500, stopOnInteraction: false, stopOnMouseEnter: true }));

  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: 'ai', text: "Bonjour ! Comment puis-je vous aider à mieux manger aujourd'hui ?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  
  const [firestore, setFirestore] = useState<Firestore | null>(null);
  const [carouselItems, setCarouselItems] = useState<CarouselItemType[]>([]);
  const [isLoadingCarousel, setIsLoadingCarousel] = useState(true);
  const [testimonials, setTestimonials] = useState<Feedback[]>([]);
  const [isLoadingTestimonials, setIsLoadingTestimonials] = useState(true);
  const [isFeedbackFormOpen, setIsFeedbackFormOpen] = useState(false);
  
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  
  const { user } = useUser();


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

  const fetchTestimonials = async (db: Firestore) => {
    setIsLoadingTestimonials(true);
    try {
        const feedbacksRef = collection(db, 'feedbacks');
        const q = query(feedbacksRef, where('rating', '>=', 4), orderBy('rating', 'desc'), orderBy('createdAt', 'desc'), limit(3));
        const feedbacksSnapshot = await getDocs(q);
        const positiveFeedbacks = feedbacksSnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Feedback));
        
        setTestimonials(positiveFeedbacks);
    } catch (error) {
        console.error("Failed to fetch feedbacks:", error);
    } finally {
        setIsLoadingTestimonials(false);
    }
  };

  useEffect(() => {
    if (!firestore) return;

    async function fetchCarouselItems() {
      setIsLoadingCarousel(true);
      try {
        const itemsCollectionRef = collection(firestore as Firestore, 'carouselItems');
        const itemsSnapshot = await getDocs(itemsCollectionRef);
        if (itemsSnapshot.empty) {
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
    fetchTestimonials(firestore);

  }, [firestore]);


  useEffect(() => {
    if (scrollAreaRef.current) {
        setTimeout(() => {
            scrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]')?.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
        }, 100);
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      sender: 'user',
      text: inputValue,
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
        const response = await chatAction({ message: inputValue });
        const aiResponse: Message = {
            id: Date.now() + 1,
            sender: 'ai',
            text: response,
        };
        setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
        console.error(error);
        const aiErrorMessage: Message = {
            id: Date.now() + 1,
            sender: 'ai',
            text: "Désolé, je rencontre un problème. Veuillez réessayer plus tard.",
        };
        setMessages(prev => [...prev, aiErrorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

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

  const handleFeedbackSubmitted = () => {
    setIsFeedbackFormOpen(false);
    if (firestore) {
        fetchTestimonials(firestore);
    }
  }
  
  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-body">
      <Header />

      <main className="flex-1">
        {/* Mini Carousel Section */}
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

        {/* Hero Section */}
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
        
        {/* Partners Section */}
        <section id="partners" className="w-full border-b py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {partners.map((partner, index) => (
                <VideoCard
                  key={index}
                  icon={partner.icon}
                  title={partner.title}
                  description={partner.description}
                  link={partner.link}
                  videoSrc={partner.videoSrc}
                  videoOverlayText={partner.videoOverlayText}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Meal Suggestions Section */}
        <section className="w-full border-t bg-card/20 py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Propositions pour vous
              </h2>
              <p className="mt-4 text-muted-foreground">
                Découvrez des plats sains et délicieux, conçus par notre plateforme pour s'adapter à vos goûts et objectifs.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {staticMealSuggestions.map((suggestion) => (
                  <MealSuggestionCard
                    key={suggestion.id}
                    title={suggestion.name ?? 'Repas suggéré'}
                    description={suggestion.description}
                    imageUrl={suggestion.imageUrl || `https://picsum.photos/seed/${suggestion.name.replace(/\s/g, '-')}/600/400`}
                    imageHint={`${suggestion.category} ${suggestion.origin}`}
                  />
                ))}
            </div>
             <div className="mt-12 text-center">
                <Button variant="outline" asChild>
                    <Link href="/register">Voir plus de suggestions</Link>
                </Button>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="features" className="w-full bg-card/30 py-20 md:py-24 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-16 max-w-2xl text-center">
               <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Simple, que vous soyez seul ou à deux
              </h2>
              <p className="mt-4 text-muted-foreground">
                Manger sainement en couple ou en solo n'a jamais été aussi facile.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {howItWorks.map((step, index) => (
                <div key={index} className="relative z-10 flex flex-col items-center text-center">
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-primary/50 bg-background shadow-lg">
                    {step.icon}
                  </div>
                  <h3 className="mb-2 text-xl font-bold">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="w-full py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Ils nous font confiance
              </h2>
              <p className="mt-4 text-muted-foreground">
                Découvrez ce que nos utilisateurs pensent de leur coach alimentaire personnel.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {isLoadingTestimonials ? (
                 Array.from({ length: 3 }).map((_, index) => (
                  <Card key={index} className="flex flex-col justify-between shadow-lg">
                    <CardContent className="pt-6">
                      <Skeleton className="h-5 w-24 mb-4" />
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-3/4" />
                    </CardContent>
                    <CardHeader className="flex-row items-center gap-4 pt-4">
                      <Skeleton className="h-12 w-12 rounded-full" />
                      <div>
                        <Skeleton className="h-4 w-28 mb-2" />
                        <Skeleton className="h-3 w-20" />
                      </div>
                    </CardHeader>
                  </Card>
                ))
              ) : testimonials.length > 0 ? (
                testimonials.map((testimonial) => (
                  <Card key={testimonial.id} className="flex flex-col justify-between shadow-lg">
                    <CardContent className="pt-6">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={cn('h-5 w-5', (testimonial.rating || 0) > i ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/30')}
                          />
                        ))}
                      </div>
                      <p className="mt-4 text-muted-foreground">
                        "{testimonial.comment}"
                      </p>
                    </CardContent>
                    <CardHeader className="flex-row items-center gap-4 pt-4">
                       <div className="h-12 w-12 rounded-full flex items-center justify-center bg-muted">
                          <span className="text-lg font-bold">{testimonial.userName.charAt(0)}</span>
                      </div>
                      <div>
                        <CardTitle className="text-base">{testimonial.userName}</CardTitle>
                        <CardDescription>Utilisateur</CardDescription>
                      </div>
                    </CardHeader>
                  </Card>
                ))
              ) : (
                <p className="col-span-full text-center text-muted-foreground">Aucun avis à afficher pour le moment.</p>
              )}
            </div>
            <div className="mt-12 text-center">
              {user ? (
                 <Dialog open={isFeedbackFormOpen} onOpenChange={setIsFeedbackFormOpen}>
                    <DialogTrigger asChild>
                        <Button>
                           <PlusCircle className="mr-2 h-4 w-4" />
                           Ajouter mon avis
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Partagez votre expérience</DialogTitle>
                            <DialogDescription>
                                Votre avis nous aide à nous améliorer. Merci pour votre contribution !
                            </DialogDescription>
                        </DialogHeader>
                        <FeedbackForm user={user} onSubmitted={handleFeedbackSubmitted} />
                    </DialogContent>
                </Dialog>
              ) : (
                <Button asChild>
                    <Link href="/register">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Ajouter mon avis
                    </Link>
                </Button>
              )}
            </div>
          </div>
        </section>

         {/* Call to Action */}
        <section className="w-full bg-primary/10 py-20 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter text-primary sm:text-4xl">
              Rejoignez la Bêta de My Cook Flex
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-foreground/80">
              Utilisez notre version bêta gratuitement et aidez-nous à construire le meilleur coach alimentaire personnel.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/register">Rejoindre la bêta gratuitement</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

       <Footer />

      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="default"
            size="icon"
            className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full shadow-lg"
          >
            <BotMessageSquare className="h-8 w-8" />
            <span className="sr-only">Assistant personnel</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 mr-4 mb-2 p-0" side="top" align="end">
          <div className="flex h-[28rem] flex-col">
            <div className="flex-shrink-0 border-b p-4">
              <h4 className="font-medium leading-none">Assistant Personnel</h4>
              <p className="text-sm text-muted-foreground">
                Votre assistant nutritionnel
              </p>
            </div>
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex items-end gap-2",
                      message.sender === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {message.sender === 'ai' && (
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <BotMessageSquare className="h-5 w-5" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[75%] rounded-lg p-3 text-sm",
                        message.sender === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      )}
                    >
                      <ReactMarkdown
                        components={{
                            p: ({node, ...props}) => <p className="mb-0" {...props} />,
                        }}
                      >
                        {message.text}
                      </ReactMarkdown>
                    </div>
                  </div>
                ))}
                 {isLoading && (
                  <div className="flex items-end gap-2 justify-start">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <BotMessageSquare className="h-5 w-5" />
                    </div>
                    <div className="max-w-[75%] rounded-lg p-3 text-sm bg-muted flex items-center">
                        <Loader2 className="h-5 w-5 animate-spin" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
            <div className="flex-shrink-0 border-t p-4">
              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Posez votre question..."
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button type="submit" size="icon" disabled={!inputValue.trim() || isLoading}>
                  <Send className="h-4 w-4" />
                  <span className="sr-only">Envoyer</span>
                </Button>
              </form>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
