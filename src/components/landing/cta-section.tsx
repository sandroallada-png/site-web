import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CtaSection() {
    return (
        <section className="w-full bg-primary/10 py-20 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter text-primary sm:text-4xl">
              Rejoignez la Bêta de My Cook Flex
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-foreground/80">
              Utilisez notre version bêta gratuitement et aidez-nous à construire le meilleur coach alimentaire personnel.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/register">Rejoindre la bêta gratuitement</Link>
              </Button>
            </div>
          </div>
        </section>
    );
}
