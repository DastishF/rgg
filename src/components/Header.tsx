import { Package, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';

interface HeaderProps {
  onContactClick: () => void;
}

export function Header({ onContactClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleContactClick = () => {
    onContactClick();
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-primary/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full"></div>
              <Package className="w-8 h-8 text-primary relative z-10" />
            </div>
            <div>
              <div className="text-xl tracking-tight text-foreground">
                LIKE A DRAGON
              </div>
              <div className="text-xs text-primary tracking-wider">LOGISTICS</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-foreground/80 hover:text-primary transition-colors">
              Услуги
            </a>
            <a href="#tracking" className="text-foreground/80 hover:text-primary transition-colors">
              Отследить груз
            </a>
            <a href="#shipping" className="text-foreground/80 hover:text-primary transition-colors">
              Отправить груз
            </a>
            <a href="#about" className="text-foreground/80 hover:text-primary transition-colors">
              О компании
            </a>
            <Button 
              onClick={onContactClick}
              className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/50"
            >
              Связаться с нами
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-primary/20 flex flex-col gap-4">
            <a 
              href="#services" 
              className="text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Услуги
            </a>
            <a 
              href="#tracking" 
              className="text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Отследить груз
            </a>
            <a 
              href="#shipping" 
              className="text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Отправить груз
            </a>
            <a 
              href="#about" 
              className="text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              О компании
            </a>
            <Button 
              onClick={handleContactClick}
              className="bg-primary hover:bg-primary/90 text-white w-full"
            >
              Связаться с нами
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
