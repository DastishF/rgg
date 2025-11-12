import { useState } from 'react';
import { Search, Package, Truck, CheckCircle, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface TrackingInfo {
  trackingNumber: string;
  status: 'processing' | 'in_transit' | 'delivered';
  currentLocation: string;
  estimatedDelivery: string;
  events: {
    date: string;
    time: string;
    status: string;
    location: string;
  }[];
}

export function TrackingSection() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingInfo, setTrackingInfo] = useState<TrackingInfo | null>(null);

  const handleTrack = () => {
    // Mock tracking data
    setTrackingInfo({
      trackingNumber: trackingNumber,
      status: 'in_transit',
      currentLocation: 'Москва, Сортировочный центр',
      estimatedDelivery: '12 ноября 2025',
      events: [
        {
          date: '10 ноября',
          time: '14:30',
          status: 'Груз принят',
          location: 'Владивосток, Пункт приема',
        },
        {
          date: '10 ноября',
          time: '18:45',
          status: 'Отправлен на сортировку',
          location: 'Владивосток, Склад',
        },
        {
          date: '11 ноября',
          time: '09:20',
          status: 'В пути',
          location: 'Новосибирск, Транзит',
        },
        {
          date: '11 ноября',
          time: '22:15',
          status: 'Прибыл в сортировочный центр',
          location: 'Москва, Сортировочный центр',
        },
      ],
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing':
        return <Package className="w-5 h-5" />;
      case 'in_transit':
        return <Truck className="w-5 h-5" />;
      case 'delivered':
        return <CheckCircle className="w-5 h-5" />;
      default:
        return <Package className="w-5 h-5" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'processing':
        return 'Обработка';
      case 'in_transit':
        return 'В пути';
      case 'delivered':
        return 'Доставлено';
      default:
        return status;
    }
  };

  return (
    <section id="tracking" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary">Отслеживание в реальном времени</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-4">Отследить груз</h2>
            <p className="text-muted-foreground">
              Введите трек-номер для получения актуальной информации о вашей посылке
            </p>
          </div>

          {/* Search Box */}
          <Card className="p-6 bg-card border-primary/20 shadow-lg shadow-primary/5 mb-8">
            <div className="flex gap-4">
              <Input
                placeholder="Введите трек-номер (например: DRG123456789)"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                className="flex-1 bg-input-background border-primary/20"
                onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
              />
              <Button
                onClick={handleTrack}
                className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/50"
              >
                <Search className="w-4 h-4 mr-2" />
                Отследить
              </Button>
            </div>
          </Card>

          {/* Tracking Results */}
          {trackingInfo && (
            <Card className="p-6 bg-card border-primary/20 shadow-lg shadow-primary/5">
              {/* Status Header */}
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-primary/20">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Трек-номер</div>
                  <div className="text-xl">{trackingInfo.trackingNumber}</div>
                </div>
                <Badge className="bg-primary/20 text-primary border-primary/30 px-4 py-2">
                  {getStatusIcon(trackingInfo.status)}
                  <span className="ml-2">{getStatusText(trackingInfo.status)}</span>
                </Badge>
              </div>

              {/* Current Status */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Текущее местоположение</div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{trackingInfo.currentLocation}</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Ожидаемая доставка</div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>{trackingInfo.estimatedDelivery}</span>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div>
                <h3 className="mb-4">История перемещений</h3>
                <div className="space-y-4">
                  {trackingInfo.events.map((event, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                        </div>
                        {index < trackingInfo.events.length - 1 && (
                          <div className="w-0.5 h-full bg-primary/20 my-1"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-sm text-muted-foreground">{event.date}</span>
                          <span className="text-sm text-muted-foreground">{event.time}</span>
                        </div>
                        <div className="mb-1">{event.status}</div>
                        <div className="text-sm text-muted-foreground">{event.location}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
