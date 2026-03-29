import Image from 'next/image';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-lg font-bold transition-all hover:scale-105" aria-label="My Cook Flex Home">
      <Image src="/new-logo/logo-favicon.png" alt="My Cook Flex Logo" width={32} height={32} className="rounded-lg shadow-sm" />
      <span className="font-headline tracking-tight">my cook flex</span>
    </Link>
  );
}
