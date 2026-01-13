'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Logo } from '@/components/icons';
import { Mail, Phone, LifeBuoy, HelpCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Header } from '@/components/layout/header';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";


export default function SupportPage() {
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        toast({
            title: "Message envoyé !",
            description: "Merci de nous avoir contactés. Notre équipe vous répondra dans les plus brefs délais.",
        });
        (e.target as HTMLFormElement).reset();
    };

    const faqItems = [
    {
      question: "Comment My Cook Flex personnalise-t-il mes plans de repas ?",
      answer: "Lors de votre inscription, vous définissez vos objectifs (perte de poids, prise de masse, etc.), vos préférences alimentaires et vos allergies. Notre outil utilise ces informations pour générer des suggestions de repas et des plans entièrement sur mesure. Plus vous utilisez l'application, plus il apprend et affine ses recommandations."
    },
    {
      question: "Puis-je utiliser l'application avec mon partenaire ?",
      answer: "Absolument ! My Cook Flex est conçu pour les célibataires et les couples. Vous pouvez connecter vos profils pour créer un calendrier de repas commun qui prend en compte les objectifs et les goûts de chacun, simplifiant ainsi l'organisation des repas à deux."
    },
    {
      question: "Comment fonctionne la fonctionnalité 'Mon Frigo' ?",
      answer: "Ajoutez simplement les ingrédients que vous avez déjà dans votre frigo. Ensuite, cliquez sur 'Suggérer des recettes' et notre IA vous proposera des plats réalisables. Elle vous indiquera même les quelques ingrédients qui pourraient vous manquer pour compléter la recette."
    },
    {
        question: "Comment gagner de l'XP et monter de niveau ?",
        answer: "Vous gagnez des points d'expérience (XP) en réalisant des actions alignées avec vos objectifs : enregistrer un repas sain, cuisiner une recette de l'application, tenir vos séries de jours consécutifs, etc. Chaque 500 XP, vous montez d'un niveau et débloquez de nouvelles récompenses."
    }
  ];

  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-body">
      <Header />

      <main className="flex-1">
        <section className="w-full py-20 md:py-32 bg-primary/5">
          <div className="container mx-auto px-4 text-center">
            <LifeBuoy className="mx-auto h-12 w-12 text-primary" />
            <h1 className="mt-4 font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Support Client
            </h1>
            <p className="mx-auto mt-4 max-w-[700px] text-lg text-muted-foreground md:text-xl">
              Nous sommes là pour vous aider. N'hésitez pas à nous contacter pour toute question ou problème.
            </p>
          </div>
        </section>

        <section className="w-full py-16 md:py-24">
          <div className="container mx-auto grid grid-cols-1 gap-12 px-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Envoyez-nous un message</CardTitle>
                  <CardDescription>
                    Remplissez le formulaire ci-dessous et nous vous répondrons dans les 24 heures ouvrées.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">Votre Nom</Label>
                        <Input id="name" placeholder="ex: Jean Dupont" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Votre Email</Label>
                        <Input id="email" type="email" placeholder="ex: jean.dupont@email.com" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Sujet</Label>
                      <Input id="subject" placeholder="ex: Problème de facturation" required />
                    </div>
                    <div className="space-y-2">
                       <Label htmlFor="message">Votre message</Label>
                      <Textarea id="message" placeholder="Décrivez votre problème ou votre question ici..." className="min-h-32" required />
                    </div>
                    <Button type="submit" className="w-full">Envoyer le message</Button>
                  </form>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-8">
               <Card className="shadow-md">
                <CardHeader>
                  <CardTitle>Contact Direct</CardTitle>
                  <CardDescription>Pour une assistance immédiate.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Mail className="h-6 w-6 text-primary" />
                    <div>
                      <h4 className="font-semibold">Email</h4>
                      <a href="mailto:support@mycookflex.com" className="text-muted-foreground hover:text-primary">support@mycookflex.com</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="h-6 w-6 text-primary" />
                    <div>
                      <h4 className="font-semibold">Téléphone</h4>
                      <p className="text-muted-foreground">+33 7 46 57 54 06</p>
                      <p className="text-xs text-muted-foreground/80">Lundi - Vendredi, 9h - 18h CET</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle>Consultez notre Forum</CardTitle>
                  <CardDescription>Trouvez des réponses auprès de la communauté.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="mb-4 text-sm text-muted-foreground">
                        De nombreuses questions trouvent déjà leur réponse grâce à l'entraide de nos utilisateurs.
                    </p>
                    <Button asChild variant="outline" className="w-full">
                        <Link href="/forum">Aller au Forum</Link>
                    </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full bg-muted/30 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <HelpCircle className="mx-auto h-10 w-10 text-primary" />
              <h2 className="mt-4 font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Foire Aux Questions
              </h2>
              <p className="mt-4 text-muted-foreground">
                Trouvez rapidement des réponses aux questions les plus fréquentes.
              </p>
            </div>
            <div className="mx-auto max-w-3xl">
              <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, index) => (
                  <AccordionItem value={`item-${index + 1}`} key={index}>
                    <AccordionTrigger className="text-left font-semibold">{item.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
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
