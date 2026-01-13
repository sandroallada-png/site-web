import { Button } from "@/components/ui/button";
import { MealSuggestionCard } from "./meal-suggestion-card";
import Link from "next/link";

const staticMealSuggestions = [
    {
        id: 'static-1',
        name: 'Spaghetti Bolognaise Maison',
        category: 'Plat Quotidien',
        origin: 'Italienne',
        cookingTime: '35 min',
        description: "Un grand classique réconfortant, facile à préparer et apprécié de tous.",
        imageUrl: 'https://images.unsplash.com/photo-1605888969139-42cca4308aa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzcGFnaGV0dGllfGVufDB8fHx8MTc2NTU2Mjg3OXww&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'spaghetti bolognese'
    },
    {
        id: 'static-2',
        name: 'Salade César au Poulet Grillé',
        category: 'Healthy',
        origin: 'Mondiale',
        cookingTime: '20 min',
        description: "Une salade complète, saine et savoureuse, parfaite pour un déjeuner léger mais nourrissant.",
        imageUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        imageHint: 'chicken caesar salad'
    },
    {
        id: 'static-3',
        name: 'Curry de Poulet Coco',
        category: 'Cuisine du Monde',
        origin: 'Asiatique',
        cookingTime: '30 min',
        description: "Un plat exotique et crémeux, qui vous fera voyager le temps d'un repas.",
        imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        imageHint: 'chicken curry'
    }
];

export function MealSuggestionsSection() {
    return (
        <section className="w-full border-t bg-card/20 py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Propositions pour vous
              </h2>
              <p className="mt-4 text-muted-foreground">
                Découvrez des plats sains et délicieux, conçus par notre plateforme pour s'adapter à vos goûts et objectifs.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {staticMealSuggestions.map((suggestion) => {
                  return (
                    <MealSuggestionCard
                        key={suggestion.id}
                        title={suggestion.name ?? 'Repas suggéré'}
                        description={suggestion.description}
                        imageUrl={suggestion.imageUrl || `https://picsum.photos/seed/${suggestion.name.replace(/\s/g, '-')}/600/400`}
                        imageHint={`${suggestion.category} ${suggestion.origin}`}
                    />
                  );
                })}
            </div>
             <div className="mt-12 text-center">
                <Button variant="outline" asChild>
                    <Link href="/register">Voir plus de suggestions</Link>
                </Button>
            </div>
          </div>
        </section>
    );
}
