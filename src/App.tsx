import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BenefitsStrip } from './components/BenefitsStrip';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GalleryMarquee } from './components/GalleryMarquee';
import { Header } from './components/Header';
import { HeroVideo } from './components/HeroVideo';
import { ServicesSection } from './components/ServicesSection';
import { SpacesSection } from './components/SpacesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppModal } from './components/WhatsAppModal';
import { WhyChooseSection } from './components/WhyChooseSection';

export default function App() {
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [presetService, setPresetService] = useState<string | undefined>(
    undefined,
  );

  const handleOpenWhatsApp = (service?: string) => {
    setPresetService(service);
    setWhatsAppOpen(true);
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FFF8FA] text-[#431B29]">
      <Header onOpenWhatsApp={handleOpenWhatsApp} />
      <main>
        <HeroVideo />
        <BenefitsStrip />
        <AboutSection onOpenWhatsApp={handleOpenWhatsApp} />
        <ServicesSection onOpenWhatsApp={handleOpenWhatsApp} />
        <SpacesSection onOpenWhatsApp={handleOpenWhatsApp} />
        <WhyChooseSection />
        <GalleryMarquee />
        <TestimonialsSection onOpenWhatsApp={handleOpenWhatsApp} />
        <ContactSection onOpenWhatsApp={handleOpenWhatsApp} />
      </main>
      <Footer onOpenWhatsApp={handleOpenWhatsApp} />
      <WhatsAppModal
        isOpen={whatsAppOpen}
        presetService={presetService}
        onClose={() => setWhatsAppOpen(false)}
      />
    </div>
  );
}
