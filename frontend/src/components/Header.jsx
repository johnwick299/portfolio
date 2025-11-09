import React from 'react';
import { Button } from './ui/button';
import { Moon, Sun } from 'lucide-react';

const Header = ({ theme, toggleTheme }) => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        <div className="text-xl font-semibold tracking-tight cursor-pointer" onClick={() => scrollToSection('hero')}>
          JW
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('about')} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
            About
          </button>
          <button onClick={() => scrollToSection('projects')} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
            Projects
          </button>
          <button onClick={() => scrollToSection('services')} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
            Services
          </button>
          <button onClick={() => scrollToSection('contact')} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
            Contact
          </button>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="transition-transform duration-200 hover:scale-110"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button 
            onClick={() => scrollToSection('contact')}
            className="transition-transform duration-200 hover:scale-105"
          >
            Get in touch
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
