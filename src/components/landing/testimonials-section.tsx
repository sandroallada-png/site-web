'use client';

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Star, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { FeedbackForm } from '@/components/landing/feedback-form';
import { useUser, type User } from "@/firebase";
import Link from "next/link";
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getFirestore, collection, getDocs, query, where, orderBy, limit, type Firestore } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';
import type { Feedback } from '@/lib/types';


export function TestimonialsSection() {
    const [app, setApp] = useState<FirebaseApp | null>(null);
    const [firestore, setFirestore] = useState<Firestore | null>(null);
    const [testimonials, setTestimonials] = useState<Feedback[]>([]);
    const [isLoadingTestimonials, setIsLoadingTestimonials] = useState(true);
    const [isFeedbackFormOpen, setIsFeedbackFormOpen] = useState(false);
    const { user } = useUser();

    useEffect(() => {
        if (getApps().length === 0) {
            try {
                const newApp = initializeApp(firebaseConfig);
                setApp(newApp);
                setFirestore(getFirestore(newApp));
            } catch(e) {
                console.error(e);
            }
        } else {
            const existingApp = getApps()[0];
            setApp(existingApp);
            setFirestore(getFirestore(existingApp));
        }
    }, []);

    const fetchTestimonials = async () => {
        if (!firestore) return;
        setIsLoadingTestimonials(true);
        try {
            const feedbacksRef = collection(firestore, 'feedbacks');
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
        fetchTestimonials();
    }, [firestore]);


    const handleFeedbackSubmitted = () => {
        setIsFeedbackFormOpen(false);
        fetchTestimonials();
    }

    return (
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
    );
}
