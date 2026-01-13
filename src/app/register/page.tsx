import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <h1 className="text-4xl font-bold font-headline mb-4">Rejoignez-nous</h1>
      <p className="text-muted-foreground mb-8 max-w-md">
        La page d'inscription est en cours de construction. Revenez bientôt pour créer votre compte et commencer votre parcours vers une alimentation plus saine !
      </p>
      <Button asChild>
        <Link href="/">Retour à l'accueil</Link>
      </Button>
    </div>
  );
}
