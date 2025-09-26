"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  const [offsetY, setOffsetY] = useState(0);
  const handleScroll = () => setOffsetY(window.pageYOffset);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 z-[-1]" style={{ transform: `translateY(${offsetY * 0.5}px)` }}>
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-background/60"></div>
      </div>

      <div className="z-10 flex flex-col items-center p-4 text-secondary-foreground">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter mb-4" style={{ textShadow: '0 0 20px rgba(15, 25, 35, 0.8)' }}>
          Valorant
        </h1>
        <p className="max-w-2xl text-lg md:text-xl font-body mb-8 text-foreground" style={{ textShadow: '0 0 10px rgba(15, 25, 35, 0.8)' }}>
          A 5v5 character-based tactical shooter where precise gunplay meets unique agent abilities.
        </p>
        <Button size="lg" className="btn-glow text-lg font-semibold" asChild>
          <a href="#">
            Play Free <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </Button>
      </div>
    </section>
  );
}
