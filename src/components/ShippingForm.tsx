import { useState } from 'react';
import { PackagePlus, MapPin, User, Phone, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';

export function ShippingForm() {
  const [formData, setFormData] = useState({
    senderName: '',
    senderPhone: '',
    senderEmail: '',
    senderAddress: '',
    recipientName: '',
    recipientPhone: '',
    recipientAddress: '',
    serviceType: '',
    packageWeight: '',
    packageDescription: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate mock tracking number
    const trackingNumber = `DRG${Math.floor(Math.random() * 1000000000)}`;
    toast.success(`Груз принят! Трек-номер: ${trackingNumber}`, {
      description: 'Мы отправили вам подтверждение на email',
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="shipping" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <PackagePlus className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary">Оформление доставки</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-4">Отправить груз</h2>
            <p className="text-muted-foreground">
              Заполните форму и мы свяжемся с вами для уточнения деталей
            </p>
          </div>

          {/* Form */}
          <Card className="p-8 bg-card border-primary/20 shadow-lg shadow-primary/5">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Sender Information */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <User className="w-5 h-5 text-primary" />
                  <h3>Информация отправителя</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="senderName">Имя</Label>
                    <Input
                      id="senderName"
                      placeholder="Иван Иванов"
                      value={formData.senderName}
                      onChange={(e) => handleChange('senderName', e.target.value)}
                      className="bg-input-background border-primary/20 mt-2"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="senderPhone">Телефон</Label>
                    <Input
                      id="senderPhone"
                      type="tel"
                      placeholder="+7 (999) 123-45-67"
                      value={formData.senderPhone}
                      onChange={(e) => handleChange('senderPhone', e.target.value)}
                      className="bg-input-background border-primary/20 mt-2"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="senderEmail">Email</Label>
                    <Input
                      id="senderEmail"
                      type="email"
                      placeholder="email@example.com"
                      value={formData.senderEmail}
                      onChange={(e) => handleChange('senderEmail', e.target.value)}
                      className="bg-input-background border-primary/20 mt-2"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="senderAddress">Адрес отправки</Label>
                    <Input
                      id="senderAddress"
                      placeholder="Москва, ул. Ленина, д. 1"
                      value={formData.senderAddress}
                      onChange={(e) => handleChange('senderAddress', e.target.value)}
                      className="bg-input-background border-primary/20 mt-2"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Recipient Information */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-primary" />
                  <h3>Информация получателя</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="recipientName">Имя</Label>
                    <Input
                      id="recipientName"
                      placeholder="Петр Петров"
                      value={formData.recipientName}
                      onChange={(e) => handleChange('recipientName', e.target.value)}
                      className="bg-input-background border-primary/20 mt-2"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="recipientPhone">Телефон</Label>
                    <Input
                      id="recipientPhone"
                      type="tel"
                      placeholder="+7 (999) 123-45-67"
                      value={formData.recipientPhone}
                      onChange={(e) => handleChange('recipientPhone', e.target.value)}
                      className="bg-input-background border-primary/20 mt-2"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="recipientAddress">Адрес доставки</Label>
                    <Input
                      id="recipientAddress"
                      placeholder="Владивосток, ул. Пушкина, д. 10"
                      value={formData.recipientAddress}
                      onChange={(e) => handleChange('recipientAddress', e.target.value)}
                      className="bg-input-background border-primary/20 mt-2"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Package Information */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <PackagePlus className="w-5 h-5 text-primary" />
                  <h3>Информация о грузе</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="serviceType">Тип доставки</Label>
                    <Select
                      value={formData.serviceType}
                      onValueChange={(value) => handleChange('serviceType', value)}
                      required
                    >
                      <SelectTrigger className="bg-input-background border-primary/20 mt-2">
                        <SelectValue placeholder="Выберите тип доставки" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auto">Автодоставка (3-5 дней)</SelectItem>
                        <SelectItem value="express">Экспресс (1-2 дня)</SelectItem>
                        <SelectItem value="air">Авиаперевозка (1-3 дня)</SelectItem>
                        <SelectItem value="sea">Морская (10-20 дней)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="packageWeight">Вес груза (кг)</Label>
                    <Input
                      id="packageWeight"
                      type="number"
                      placeholder="10"
                      value={formData.packageWeight}
                      onChange={(e) => handleChange('packageWeight', e.target.value)}
                      className="bg-input-background border-primary/20 mt-2"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="packageDescription">Описание груза</Label>
                    <Input
                      id="packageDescription"
                      placeholder="Документы, одежда, электроника и т.д."
                      value={formData.packageDescription}
                      onChange={(e) => handleChange('packageDescription', e.target.value)}
                      className="bg-input-background border-primary/20 mt-2"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4">
                <Button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/50"
                  size="lg"
                >
                  Оформить отправку
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
