
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Bell, ShoppingCart, Loader2, Download, Share } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { useUser } from '@/firebase';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Separator } from '../ui/separator';

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/market", label: "Market" },
  { href: "/forum", label: "Forum", badge: '', badgeType: 'destructive' },
  { href: "/support", label: "Support" },
  { href: "/about", label: "À propos" },
];

const hasNotifications = navLinks.some(link => 'badge' in link && !!(link as any).badge);

export function Header() {
  const { user, loading: isUserLoading } = useUser();
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [isIos, setIsIos] = useState(false);
  const [isAppInstalled, setIsAppInstalled] = useState(false);

  useEffect(() => {
    // Detect iOS
    const isIosDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIos(isIosDevice);

    // Check if the app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsAppInstalled(true);
    }

    // Listen for the install prompt event
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    installPrompt.userChoice.then((choiceResult: { outcome: string }) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('User accepted the install prompt');
      } else {
        console.log('User dismissed the install prompt');
      }
      setInstallPrompt(null);
    });
  };
  
  const showInstallButton = !isAppInstalled && (installPrompt || isIos);

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-md md:px-6">
      <div className="flex items-center gap-6">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              {link.label}
              {('badge' in link && (link as any).badge !== undefined) && (
                <Badge
                  variant={(link as any).badgeType || 'default'}
                  className={cn(
                    "absolute -top-1 -right-1 h-3 w-3 justify-center rounded-full p-0 text-xs",
                    (link as any).badgeClassName
                  )}
                >
                  {(link as any).badge}
                </Badge>
              )}
              
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-2">
        {showInstallButton && (
          isIos ? (
             <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Installer l'application sur iOS">
                  <Download className="h-5 w-5" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none">Installer sur iPhone</h4>
                    <p className="text-sm text-muted-foreground">
                      Pour installer l'application, appuyez sur l'icône de partage <Share className="inline-block h-4 w-4 mx-1" /> dans Safari, puis sur "Ajouter à l'écran d'accueil".
                    </p>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          ) : (
            <Button variant="ghost" size="icon" onClick={handleInstallClick} aria-label="Installer l'application">
              <Download className="h-5 w-5" />
            </Button>
          )
        )}
        <Button variant="ghost" size="icon" className="hidden md:inline-flex">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </Button>
        <Button variant="ghost" size="icon" className="hidden md:inline-flex">
          <ShoppingCart className="h-5 w-5" />
          <span className="sr-only">Panier</span>
        </Button>
        <div className="hidden md:inline-flex">
            <ThemeToggle />
        </div>
        {isUserLoading ? (
            <Button disabled className="hidden md:inline-flex w-28">
              <Loader2 className="h-4 w-4 animate-spin" />
            </Button>
          ) : user ? (
            <Button asChild className="hidden md:inline-flex">
              <Link href="https://app.mycookflex.com/login">Tableau de bord</Link>
            </Button>
          ) : (
            <Button asChild className="hidden md:inline-flex">
              <Link href="https://app.mycookflex.com/login">Commencer</Link>
            </Button>
          )}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="relative md:hidden">
              {hasNotifications && (
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-destructive"></span>
                </span>
              )}
              <Menu className="h-6 w-6" />
              <span className="sr-only">Ouvrir le menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle className="sr-only">Menu principal</SheetTitle>
            </SheetHeader>
            <nav className="grid gap-6 text-lg font-medium mt-8">
              {navLinks.map(link => (
                <Link key={link.href} href={link.href} className="flex items-center gap-4 text-foreground/70 transition-colors hover:text-foreground">
                  {link.label}
                  {('badge' in link && (link as any).badge) && (
                    <Badge variant={(link as any).badgeType} className={cn("ml-auto", (link as any).badgeClassName)}>
                      {(link as any).badge}
                    </Badge>
                  )}
                  {link.href === "/market" && !('badge' in link) && (
                    <span className="relative ml-auto flex h-2 w-2">
                      
                    </span>
                  )}
                </Link>
              ))}
              <Separator className="my-2" />
               <div className="flex items-center justify-between">
                 <span className="text-lg font-medium text-foreground/70">Thème</span>
                 <ThemeToggle />
               </div>
               {isUserLoading ? (
                  <Button disabled size="lg" className="mt-4">
                    <Loader2 className="h-5 w-5 animate-spin" />
                  </Button>
                ) : user ? (
                  <Button asChild size="lg" className="mt-4">
                    <Link href="https://app.mycookflex.com/login">Tableau de bord</Link>
                  </Button>
                ) : (
                  <Button asChild size="lg" className="mt-4">
                    <Link href="https://app.mycookflex.com/login">Commencer</Link>
                  </Button>
                )}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

    