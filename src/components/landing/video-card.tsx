'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

type VideoCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  videoSrc: string;
  videoOverlayText: string;
};

export function VideoCard({ icon, title, description, link, videoSrc, videoOverlayText }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    videoRef.current?.play();
  };

  const handleMouseLeave = () => {
    videoRef.current?.pause();
    if(videoRef.current) videoRef.current.currentTime = 0;
  };

  return (
    <Card
      className="group overflow-hidden shadow-lg transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-1"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <CardHeader>
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            {icon}
          </div>
          <CardTitle className="text-xl pt-1">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative aspect-video overflow-hidden rounded-md">
          <video
            ref={videoRef}
            src={videoSrc}
            muted
            loop
            playsInline
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/40"></div>
           <div className="absolute bottom-2 right-2 rounded-md bg-black/50 px-2 py-1 text-xs text-white backdrop-blur-sm">
            {videoOverlayText}
          </div>
        </div>
        <CardDescription>{description}</CardDescription>
        <Button variant="link" asChild className="p-0 h-auto text-primary hover:text-primary/80">
          <Link href={link}>
            En savoir plus <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
