import { ImageWithFallback } from './figma/ImageWithFallback';
import { Award, Users, Zap, Globe } from 'lucide-react';
import { Card } from './ui/card';

const stats = [
  {
    icon: Award,
    value: '15+',
    label: 'Лет на рынке',
  },
  {
    icon: Users,
    value: '50K+',
    label: 'Клиентов',
  },
  {
    icon: Zap,
    value: '1M+',
    label: 'Доставок',
  },
  {
    icon: Globe,
    value: '200+',
    label: 'Городов',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-primary/20 shadow-2xl shadow-primary/10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1761471917395-efaf98c49122?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBkcmFnb24lMjBzdGF0dWV8ZW58MXx8fHwxNzYyNjk4NzQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Dragon Statue"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-primary/5 rounded-full blur-3xl -z-10"></div>
          </div>

          {/* Content Side */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Award className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary">О компании</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl mb-6">
              Легендарная надежность доставки
            </h2>
            
            <p className="text-muted-foreground mb-6">
              Like a Dragon Logistics — это не просто логистическая компания. Мы воплощаем 
              дух дракона: силу, скорость и непоколебимую надежность. Как легендарный дракон 
              стремителен и точен в своих движениях, так и мы доставляем ваши грузы с 
              максимальной скоростью и безопасностью.
            </p>

            <p className="text-muted-foreground mb-8">
              С 2010 года мы установили новые стандарты в логистике, объединив традиционные 
              японские принципы точности и современные технологии. Каждая доставка — это 
              наша честь, каждый клиент — наш партнер на пути к совершенству.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card
                    key={index}
                    className="p-6 bg-card/50 border-primary/20 backdrop-blur-sm"
                  >
                    <Icon className="w-8 h-8 text-primary mb-3" />
                    <div className="text-3xl mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Background Tokyo Image */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 -z-10 overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1635205411883-ae35d1169f60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b2t5byUyMG5pZ2h0JTIwbmVvbnxlbnwxfHx8fDE3NjI2OTg3NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Tokyo Night"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
