import { ListChecks, BotMessageSquare, Trophy } from "lucide-react";

const howItWorks = [
  {
    icon: <ListChecks className="h-10 w-10 text-foreground" />,
    title: 'Étape 1: Créez vos profils',
    description:
      "Que vous soyez solo ou en couple, définissez vos objectifs, régimes et goûts. Notre outil crée un plan commun ou individuel.",
  },
  {
    icon: <BotMessageSquare className="h-10 w-10 text-foreground" />,
    title: 'Étape 2: Partagez votre calendrier',
    description:
      "Recevez chaque semaine des recettes adaptées. Le calendrier de cuisine partagé simplifie l'organisation des repas à deux.",
  },
  {
    icon: <Trophy className="h-10 w-10 text-foreground" />,
    title: 'Étape 3: Restez motivés ensemble',
    description:
      "Suivez vos progrès, partagez vos succès et laissez notre plateforme ajuster vos plans pour vous aider à atteindre vos objectifs, seul ou en duo.",
  },
];

export function HowItWorksSection() {
    return (
        <section id="features" className="w-full bg-card/30 py-20 md:py-24 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-16 max-w-2xl text-center">
               <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Simple, que vous soyez seul ou à deux
              </h2>
              <p className="mt-4 text-muted-foreground">
                Manger sainement en couple ou en solo n'a jamais été aussi facile.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {howItWorks.map((step, index) => (
                <div key={index} className="relative z-10 flex flex-col items-center text-center">
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-primary/50 bg-background shadow-lg">
                    {step.icon}
                  </div>
                  <h3 className="mb-2 text-xl font-bold">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
    );
}
