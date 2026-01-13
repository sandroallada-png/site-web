import { Logo } from '@/components/icons/logo';
import Link from 'next/link';

export function Footer() {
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
