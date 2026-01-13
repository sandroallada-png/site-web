'use client';

import { Header } from '@/components/layout/header';
import { Logo } from '@/components/icons';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-body">
      <Header />

      <main className="flex-1 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="prose prose-lg mx-auto dark:prose-invert max-w-4xl">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Conditions Générales d’Utilisation (CGU)
            </h1>
            <p className="text-sm text-muted-foreground">Plateforme : MyCookFlex</p>

            <h2>1. Présentation de la plateforme</h2>
            <p>
              MyCookFlex est une plateforme numérique de planification de repas, permettant
              aux utilisateurs de créer, organiser et personnaliser leurs menus, recettes et
              habitudes alimentaires via un site web et/ou une application mobile.
            </p>

            <h2>2. Acceptation des conditions</h2>
            <p>
              L’utilisation de la plateforme implique l’acceptation pleine et entière des présentes
              Conditions Générales d’Utilisation.
            </p>
            <p>
              Si l’utilisateur n’accepte pas ces conditions, il doit cesser immédiatement l’utilisation
              du service.
            </p>

            <h2>3. Accès au service</h2>
            <ul>
              <li>L’accès est réservé aux utilisateurs disposant d’un compte actif.</li>
              <li>L’utilisateur est responsable des informations fournies lors de l’inscription.</li>
              <li>MyCookFlex se réserve le droit de suspendre ou supprimer un compte en cas de non-respect des CGU.</li>
            </ul>

            <h2>4. Services proposés</h2>
            <p>MyCookFlex propose notamment :</p>
            <ul>
              <li>La planification personnalisée de repas</li>
              <li>La gestion de recettes</li>
              <li>Des recommandations alimentaires</li>
              <li>Des outils d’organisation (calendrier, listes, rappels)</li>
            </ul>
            <p>MyCookFlex ne remplace pas un avis médical ou nutritionnel professionnel.</p>

            <h2>5. Responsabilités de l’utilisateur</h2>
            <p>L’utilisateur s’engage à :</p>
            <ul>
              <li>Utiliser la plateforme de manière légale</li>
              <li>Ne pas publier de contenu illicite, trompeur ou offensant</li>
              <li>Ne pas tenter de perturber le fonctionnement du service</li>
            </ul>

            <h2>6. Responsabilité de MyCookFlex</h2>
            <p>MyCookFlex ne saurait être tenue responsable :</p>
            <ul>
              <li>Des choix alimentaires de l’utilisateur</li>
              <li>Des dommages indirects liés à l’utilisation du service</li>
              <li>Des interruptions temporaires pour maintenance</li>
            </ul>

            <h2>7. Propriété intellectuelle</h2>
            <p>
              Tous les contenus (textes, logos, design, fonctionnalités) sont la propriété exclusive
              de MyCookFlex.
            </p>
            <p>Toute reproduction est interdite sans autorisation écrite.</p>

            <h2>8. Suspension et résiliation</h2>
            <p>MyCookFlex peut suspendre ou résilier un compte en cas de :</p>
            <ul>
              <li>Violation des CGU</li>
              <li>Activité frauduleuse</li>
              <li>Usage abusif du service</li>
            </ul>

            <h2>9. Modification des CGU</h2>
            <p>
              MyCookFlex se réserve le droit de modifier les présentes CGU à tout moment.
              Les utilisateurs seront informés de toute mise à jour.
            </p>

            <h2>10. Droit applicable</h2>
            <p>
              Les présentes CGU sont régies par le droit français.
              Tout litige sera soumis aux tribunaux compétents.
            </p>
          </div>
        </div>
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
