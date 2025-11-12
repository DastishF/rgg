import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ContactDialog({ open, onOpenChange }: ContactDialogProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Сообщение отправлено!', {
      description: 'Мы свяжемся с вами в ближайшее время',
    });
    onOpenChange(false);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] bg-card border-primary/20">
        <DialogHeader>
          <DialogTitle className="text-2xl">Связаться с нами</DialogTitle>
          <DialogDescription>
            Заполните форму и мы свяжемся с вами в течение 24 часов
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="contact-name">Имя *</Label>
              <Input
                id="contact-name"
                placeholder="Иван Иванов"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-input-background border-primary/20 mt-2"
                required
              />
            </div>
            <div>
              <Label htmlFor="contact-phone">Телефон *</Label>
              <Input
                id="contact-phone"
                type="tel"
                placeholder="+7 (999) 123-45-67"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-input-background border-primary/20 mt-2"
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="contact-email">Email *</Label>
            <Input
              id="contact-email"
              type="email"
              placeholder="email@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-input-background border-primary/20 mt-2"
              required
            />
          </div>

          <div>
            <Label htmlFor="contact-message">Сообщение *</Label>
            <Textarea
              id="contact-message"
              placeholder="Расскажите, чем мы можем помочь..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="bg-input-background border-primary/20 mt-2 min-h-[120px]"
              required
            />
          </div>

          <div className="border-t border-primary/20 pt-6">
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="text-sm mb-1">Телефон</div>
                  <a href="tel:+79991234567" className="text-sm text-muted-foreground hover:text-primary">
                    +7 (999) 123-45-67
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="text-sm mb-1">Email</div>
                  <a href="mailto:info@dragonlogistics.ru" className="text-sm text-muted-foreground hover:text-primary">
                    info@dragonlogistics.ru
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <div className="text-sm mb-1">Адрес</div>
                  <p className="text-sm text-muted-foreground">
                    Москва, ул. Ленина, д. 1
                  </p>
                </div>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/50"
            >
              <Send className="w-4 h-4 mr-2" />
              Отправить сообщение
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
