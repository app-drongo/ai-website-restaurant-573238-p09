'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { ChefHat, Star, Clock, MapPin, Utensils, Award } from 'lucide-react';

export default function Hero() {
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=1080&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1920&h=1080&fit=crop&crop=center',
  ];

  useEffect(() => {
    setIsVisible(true);

    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReservation = () => {
    if (typeof window !== 'undefined') {
      window.open('tel:+1234567890', '_self');
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Dynamic Background Images */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-2000 ease-in-out ${
              index === currentImageIndex ? 'opacity-40 scale-105' : 'opacity-0 scale-100'
            }`}
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/85 to-background/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-accent/5" />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 left-10 opacity-10 animate-float">
        <Utensils className="w-20 h-20 text-primary" />
      </div>
      <div className="absolute top-32 right-16 opacity-15 animate-pulse">
        <ChefHat className="w-16 h-16 text-accent" />
      </div>
      <div className="absolute bottom-40 left-20 opacity-10 animate-bounce">
        <Award className="w-14 h-14 text-primary" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-1500 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-3 bg-primary/15 border border-primary/30 rounded-full px-8 py-3 mb-8 backdrop-blur-md shadow-lg">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 text-primary fill-primary" />
              ))}
            </div>
            <span className="text-sm font-semibold text-primary">
              <span data-editable="badge">Fine Dining Excellence Since 1985</span>
            </span>
          </div>

          {/* Restaurant Name & Tagline */}
          <div className="mb-8">
            <h1 className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold mb-4 leading-none">
              <span
                data-editable="restaurant-name"
                className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent drop-shadow-sm"
              >
                Bella Vista
              </span>
            </h1>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent w-24"></div>
              <ChefHat className="w-8 h-8 text-primary" />
              <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent w-24"></div>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-light text-muted-foreground italic">
              <span data-editable="tagline">Authentic Italian Cuisine & Modern Elegance</span>
            </h2>
          </div>

          {/* Description */}
          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto mb-12 leading-relaxed font-light">
            <span data-editable="description">
              Indulge in a culinary journey where traditional Italian recipes meet contemporary
              artistry. Every dish is crafted with the finest imported ingredients and served in an
              atmosphere of refined elegance.
            </span>
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button
              onClick={scrollToMenu}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 py-6 text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
            >
              <Utensils className="w-5 h-5 mr-2" />
              <span data-editable="cta-menu">Explore Our Menu</span>
            </Button>
            <Button
              onClick={handleReservation}
              variant="outline"
              size="lg"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-10 py-6 text-lg font-semibold rounded-full backdrop-blur-sm bg-background/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
            >
              <span data-editable="cta-reservation">Reserve Your Table</span>
            </Button>
          </div>

          {/* Restaurant Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="group bg-card/70 backdrop-blur-md border border-border/50 rounded-3xl p-8 hover:bg-card/90 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 shadow-lg hover:shadow-xl">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-card-foreground mb-3 text-lg">
                <span data-editable="hours-title">Opening Hours</span>
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                <span data-editable="hours">
                  Tuesday - Sunday
                  <br />
                  5:30 PM - 11:00 PM
                  <br />
                  Closed Mondays
                </span>
              </p>
            </div>

            <div className="group bg-card/70 backdrop-blur-md border border-border/50 rounded-3xl p-8 hover:bg-card/90 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 shadow-lg hover:shadow-xl">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-card-foreground mb-3 text-lg">
                <span data-editable="location-title">Prime Location</span>
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                <span data-editable="location">
                  Historic Downtown
                  <br />
                  Waterfront District
                  <br />
                  Valet Parking
                </span>
              </p>
            </div>

            <div className="group bg-card/70 backdrop-blur-md border border-border/50 rounded-3xl p-8 hover:bg-card/90 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 shadow-lg hover:shadow-xl">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-card-foreground mb-3 text-lg">
                <span data-editable="awards-title">Recognition</span>
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                <span data-editable="awards">
                  Michelin Guide
                  <br />
                  Wine Spectator Award
                  <br />
                  James Beard Nominee
                </span>
              </p>
            </div>

            <div className="group bg-card/70 backdrop-blur-md border border-border/50 rounded-3xl p-8 hover:bg-card/90 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 shadow-lg hover:shadow-xl">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <ChefHat className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-card-foreground mb-3 text-lg">
                <span data-editable="chef-title">Executive Chef</span>
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                <span data-editable="chef">
                  Chef Marco Rossi
                  <br />
                  30+ Years Experience
                  <br />
                  Culinary Institute Graduate
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Elegant Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <div className="w-6 h-10 border-2 border-primary/60 rounded-full flex justify-center backdrop-blur-sm">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
          </div>
          <span className="text-xs text-muted-foreground font-medium">Scroll to explore</span>
        </div>
      </div>

      {/* Ambient Light Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/3 rounded-full blur-2xl" />
    </section>
  );
}
