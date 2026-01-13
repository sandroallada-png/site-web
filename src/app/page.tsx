import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { MiniCarouselSection } from '@/components/landing/mini-carousel-section';
import { HeroSection } from '@/components/landing/hero-section';
import { PartnersSection } from '@/components/landing/partners-section';
import { MealSuggestionsSection } from '@/components/landing/meal-suggestions-section';
import { HowItWorksSection } from '@/components/landing/how-it-works-section';
import { TestimonialsSection } from '@/components/landing/testimonials-section';
import { CtaSection } from '@/components/landing/cta-section';
import { AiChatPopover } from '@/components/landing/ai-chat-popover';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-body">
      <Header />
      <main className="flex-1">
        <MiniCarouselSection />
        <HeroSection />
        <PartnersSection />
        <MealSuggestionsSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
      <AiChatPopover />
    </div>
  );
}
