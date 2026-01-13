
'use client';

import { Header } from '@/components/layout/header';
import { Logo } from '@/components/icons';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-body">
      <Header />

      <main className="flex-1 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="prose prose-lg mx-auto dark:prose-invert max-w-4xl">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Politique de Confidentialité
            </h1>
            <p className="text-sm text-muted-foreground">Plateforme : MyCookFlex</p>

            <h2>1. Collecte des données personnelles</h2>
            <p>MyCookFlex collecte uniquement les données nécessaires au fonctionnement du service :</p>
            <ul>
              <li>Nom et prénom</li>
              <li>Adresse e-mail</li>
              <li>Données de connexion</li>
              <li>Préférences alimentaires</li>
              <li>Données d’utilisation de la plateforme</li>
            </ul>

            <h2>2. Finalités du traitement</h2>
            <p>Les données sont collectées pour :</p>
            <ul>
              <li>Fournir les services MyCookFlex</li>
              <li>Personnaliser l’expérience utilisateur</li>
              <li>Améliorer la plateforme</li>
              <li>Communiquer avec l’utilisateur (notifications, support)</li>
            </ul>

            <h2>3. Base légale (RGPD)</h2>
            <p>Le traitement des données repose sur :</p>
            <ul>
              <li>Le consentement de l’utilisateur</li>
              <li>L’exécution du contrat</li>
              <li>L’intérêt légitime de MyCookFlex</li>
            </ul>

            <h2>4. Conservation des données</h2>
            <p>Les données sont conservées :</p>
            <ul>
              <li>Tant que le compte est actif</li>
              <li>Ou pendant la durée légale nécessaire après suppression</li>
            </ul>

            <h2>5. Partage des données</h2>
            <p>MyCookFlex ne vend pas les données personnelles. Les données peuvent être partagées uniquement avec :</p>
            <ul>
              <li>Des prestataires techniques (hébergement, maintenance)</li>
              <li>Les autorités légales si requis par la loi</li>
            </ul>

            <h2>6. Sécurité des données</h2>
            <p>
              MyCookFlex met en œuvre des mesures techniques et organisationnelles pour
              garantir la sécurité et la confidentialité des données.
            </p>

            <h2>7. Droits des utilisateurs</h2>
            <p>Conformément au RGPD, l’utilisateur dispose des droits suivants :</p>
            <ul>
              <li>Droit d’accès</li>
              <li>Droit de rectification</li>
              <li>Droit de suppression</li>
              <li>Droit à la portabilité</li>
              <li>Droit d’opposition</li>
            </ul>
            <p>Les demandes peuvent être envoyées à : support@mycookflex.com</p>

            <h2>8. Cookies</h2>
            <p>MyCookFlex utilise des cookies pour :</p>
            <ul>
              <li>Le bon fonctionnement du service</li>
              <li>L’analyse statistique</li>
            </ul>
            <p>L’utilisateur peut gérer ses préférences via son navigateur.</p>

            <h2>9. Modification de la politique</h2>
            <p>
              La présente politique peut être mise à jour à tout moment.
              Les utilisateurs seront informés de toute modification importante.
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
