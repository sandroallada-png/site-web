import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <h1 className="text-4xl font-bold font-headline mb-4">Connexion</h1>
      <p className="text-muted-foreground mb-8 max-w-md">
        La page de connexion est en cours de construction. Bientôt, vous pourrez vous connecter à votre compte ici.
      </p>
      <Button asChild>
        <Link href="/">Retour à l'accueil</Link>
      </Button>
    </div>
  );
}
