import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrackingSection } from './components/TrackingSection';
import { ServicesSection } from './components/ServicesSection';
import { ShippingForm } from './components/ShippingForm';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { ContactDialog } from './components/ContactDialog';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [contactDialogOpen, setContactDialogOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header onContactClick={() => setContactDialogOpen(true)} />
      <main>
        <Hero />
        <TrackingSection />
        <ServicesSection />
        <ShippingForm />
        <AboutSection />
      </main>
      <Footer />
      <ContactDialog open={contactDialogOpen} onOpenChange={setContactDialogOpen} />
      <Toaster position="top-right" />
    </div>
  );
}
