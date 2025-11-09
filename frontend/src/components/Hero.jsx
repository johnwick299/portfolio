import React from 'react';
import { Button } from './ui/button';
import { ChevronDown } from 'lucide-react';
import { profileData } from '../mock';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center px-6 lg:px-12 pt-20">
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight">
            {profileData.greeting}
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto font-light">
            {profileData.tagline}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Button 
            size="lg" 
            onClick={() => scrollToSection('contact')}
            className="transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Get in touch
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={() => scrollToSection('about')}
            className="transition-all duration-300 hover:scale-105"
          >
            Learn more
          </Button>
        </div>
      </div>

      <button 
        onClick={() => scrollToSection('about')}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer hover:scale-110 transition-transform duration-300"
        aria-label="Scroll down"
      >
        <ChevronDown className="h-8 w-8 text-muted-foreground" />
      </button>
    </section>
  );
};

export default Hero;
