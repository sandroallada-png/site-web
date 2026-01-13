import Image from 'next/image';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-lg font-bold" aria-label="My Cook Flex Home">
      <Image src="/favicon.ico" alt="My Cook Flex Logo" width={28} height={28} />
      <span className="font-headline">My Cook Flex</span>
    </Link>
  );
}
