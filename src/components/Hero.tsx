import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { ArrowRight, Zap } from 'lucide-react';

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Учитываем высоту header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1730386114671-b1112a4c3959?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGRyYWdvbiUyMG5lb258ZW58MXx8fHwxNzYyNjk4NzQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Dragon Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">Молниеносная доставка по всей России</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-transparent">
            LIKE A DRAGON
            <br />
            LOGISTICS
          </h1>

          {/* Slogan */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-4">
            Скорость доставки подобна дракону
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
            Мы доставляем ваши грузы с непревзойденной скоростью и надежностью. 
            Полный контроль на каждом этапе пути.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/50 group"
              onClick={() => scrollToSection('shipping')}
            >
              Отправить груз
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-primary/30 hover:bg-primary/10 hover:border-primary"
              onClick={() => scrollToSection('tracking')}
            >
              Отследить посылку
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-primary/20">
            <div>
              <div className="text-3xl md:text-4xl text-primary mb-2">1000+</div>
              <div className="text-sm text-muted-foreground">Доставок в день</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Поддержка</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl text-primary mb-2">99.9%</div>
              <div className="text-sm text-muted-foreground">Вовремя</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
    </section>
  );
}
