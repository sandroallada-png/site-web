import { Salad } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-lg font-bold" aria-label="My Cook Flex Home">
      <Salad className="h-7 w-7 text-primary" />
      <span className="font-headline">My Cook Flex</span>
    </Link>
  );
}
