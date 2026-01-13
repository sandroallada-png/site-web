import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <h1 className="text-4xl font-bold font-headline mb-4">Politique de Confidentialité</h1>
      <p className="text-muted-foreground mb-8 max-w-md">
        Cette page est en cours de construction. Notre politique de confidentialité sera détaillée ici très prochainement.
      </p>
      <Button asChild>
        <Link href="/">Retour à l'accueil</Link>
      </Button>
    </div>
  );
}
