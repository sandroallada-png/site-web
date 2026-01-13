import { CookingPot, ShoppingCart, Package } from 'lucide-react';
import { VideoCard } from '@/components/landing/video-card';
import { partnerVideos } from '@/lib/partner-videos';

const partners = [
    {
        icon: <CookingPot className="h-10 w-10 text-foreground" />,
        title: 'Restaurants Partenaires',
        description: 'Mangez sainement même à l\'extérieur. Découvrez notre sélection de restaurants approuvés par nos nutritionnistes.',
        link: '/register',
        videoSrc: partnerVideos.find(v => v.id === 'restaurants')?.src ?? '',
        videoOverlayText: 'Chaud ce week-end'
    },
    {
        icon: <ShoppingCart className="h-10 w-10 text-foreground" />,
        title: 'Épiceries & Supermarchés',
        description: 'Générez votre liste de courses optimisée et faites-vous livrer les meilleurs produits frais directement chez vous.',
        link: '/register',
        videoSrc: partnerVideos.find(v => v.id === 'groceries')?.src ?? '',
        videoOverlayText: 'Promo lancée'
    },
    {
        icon: <Package className="h-10 w-10 text-foreground" />,
        title: 'Kits Repas à Cuisiner',
        description: 'Recevez chaque semaine des box avec tous les ingrédients nécessaires pour préparer vos repas en moins de 20 minutes.',
        link: '/register',
        videoSrc: partnerVideos.find(v => v.id === 'meal-kits')?.src ?? '',
        videoOverlayText: 'Nouveau Kit !'
    }
];

export function PartnersSection() {
  return (
    <section id="partners" className="w-full border-b py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {partners.map((partner, index) => (
            <VideoCard
              key={index}
              icon={partner.icon}
              title={partner.title}
              description={partner.description}
              link={partner.link}
              videoSrc={partner.videoSrc}
              videoOverlayText={partner.videoOverlayText}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
