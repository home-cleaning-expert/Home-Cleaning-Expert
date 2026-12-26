import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO, PageId } from './data/siteData';
import { AboutPage } from './components/AboutPage';
import { WhatsAppIcon } from './components/BrandIcons';
import { EnquiryModal } from './components/EnquiryForm';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HomeSections } from './components/HomeSections';
import { Navbar } from './components/Navbar';
import { PackagesPage } from './components/PackagesPage';
import { ServicesPage } from './components/ServicesPage';
import { TestimonialsPage } from './components/TestimonialsPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState('Home Deep Cleaning');

  const openEnquiry = (service?: string) => {
    setModalService(service || 'Home Deep Cleaning');
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F6F9F8] text-[#0B2A26]">
        <Navbar activePage={activePage} onNavigate={setActivePage} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              {activePage === 'home' && (
                <>
                  <HeroSection onOpenEnquiry={openEnquiry} />
                  <HomeSections onNavigate={setActivePage} onOpenEnquiry={openEnquiry} />
                </>
              )}

              {activePage === 'services' && <ServicesPage onOpenEnquiry={openEnquiry} />}

              {activePage === 'packages' && <PackagesPage onOpenEnquiry={openEnquiry} />}

              {activePage === 'testimonials' && <TestimonialsPage />}

              {activePage === 'about' && <AboutPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={setActivePage} onOpenEnquiry={openEnquiry} />

        {/* Persistent Floating WhatsApp + Call Icon Buttons */}
        <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-3">
          <a
            href={BUSINESS_INFO.whatsappPresetHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Home Cleaning Expert on WhatsApp"
            className="w-12 h-12 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
          >
            <WhatsAppIcon className="w-6 h-6" />
          </a>
          <a
            href={BUSINESS_INFO.phoneHref}
            aria-label={`Call Home Cleaning Expert at ${BUSINESS_INFO.phoneDisplay}`}
            className="w-12 h-12 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>

        <EnquiryModal
          open={modalOpen}
          defaultService={modalService}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
