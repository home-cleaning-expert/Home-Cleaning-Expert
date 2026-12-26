import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, HERO_SLIDES } from '../data/siteData';
import { WhatsAppIcon } from './BrandIcons';
import { EnquiryForm } from './EnquiryForm';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onOpenEnquiry: (service?: string) => void;
}

export function HeroSection({ onOpenEnquiry }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[activeIndex];
  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      className="relative w-full bg-[#071D1A] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Home Cleaning Expert Full Banner Slider"
    >
      {/* Full-size edge-to-edge background slider images */}
      <div className="relative w-full min-h-[540px] lg:min-h-[640px] flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0.25, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            <ImageWithFallback
              src={currentSlide.image}
              alt={currentSlide.alt}
              className="w-full h-full object-cover object-center"
              fallbackTitle={currentSlide.title}
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured dark gradient scrim for crisp text readability across full image */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#061A17]/90 via-[#061A17]/60 to-[#061A17]/40 pointer-events-none"
          aria-hidden="true"
        />

        {/* Prev / Next Slider Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 text-white items-center justify-center transition-colors cursor-pointer backdrop-blur-xs"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 text-white items-center justify-center transition-colors cursor-pointer backdrop-blur-xs"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Content overlaid ON TOP of the full-size banner image */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-14 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Banner Title + 2-Line Description + Call & WhatsApp Buttons */}
            <div className="lg:col-span-7 space-y-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#A7F3D0]">
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {currentSlide.eyebrow}
                  </p>

                  <h1
                    className="font-['Bricolage_Grotesque'] font-bold text-white leading-[1.08] tracking-tight"
                    style={{ fontSize: 'clamp(2rem, 3.8vw, 3.45rem)' }}
                  >
                    {currentSlide.title}
                  </h1>

                  <p className="text-sm sm:text-base lg:text-lg text-[#E6F2F0] leading-relaxed line-clamp-2 max-w-xl">
                    {currentSlide.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors tabular-nums whitespace-nowrap shadow-md"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      Call {BUSINESS_INFO.phoneDisplay}
                    </a>
                    <a
                      href={BUSINESS_INFO.whatsappPresetHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors whitespace-nowrap shadow-md"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      WhatsApp Us
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slide indicator dots */}
              <div className="flex items-center gap-2 pt-3" role="tablist" aria-label="Slider controls">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show slide ${idx + 1}: ${slide.serviceTag}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex ? 'w-9 bg-white' : 'w-2.5 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(currentSlide.serviceTag)}
                  className="ml-4 text-xs font-medium text-[#CCFBF1] hover:text-white underline underline-offset-4 cursor-pointer hidden sm:inline"
                >
                  Open Quick Popup
                </button>
              </div>
            </div>

            {/* Right: Enquiry Form OVER the full-size slider image */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 lg:max-w-sm lg:ml-auto w-full bg-white/97 backdrop-blur-md rounded-xl border border-white/60 shadow-2xl p-5 sm:p-6"
              aria-label="Quick Enquiry Form"
            >
              <EnquiryForm
                compact
                defaultService={currentSlide.serviceTag}
                title="Enquiry Form"
                subtitle="Name, Number & Service — instant callback at ₹500 lower rates."
              />
            </motion.aside>
          </div>
        </div>
      </div>
    </section>
  );
}
