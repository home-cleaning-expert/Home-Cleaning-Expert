import { motion } from 'framer-motion';
import { ArrowRight, Check, Clock, Phone, Wrench } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteData';
import { WhatsAppIcon } from './BrandIcons';
import { ImageWithFallback } from './ImageWithFallback';

interface ServicesPageProps {
  onOpenEnquiry: (service?: string) => void;
}

export function ServicesPage({ onOpenEnquiry }: ServicesPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      <div className="max-w-3xl space-y-4">
        <p className="text-sm font-semibold text-[#0F766E]">All 8 Core Cleaning Services</p>
        <h1 className="font-['Bricolage_Grotesque'] text-4xl sm:text-5xl font-bold tracking-tight text-[#0B2A26]">
          Specialized Cleaning Built for Indian Homes
        </h1>
        <p className="text-base sm:text-lg text-[#425955] leading-relaxed">
          From full home deep resets to carpet shampooing and hard-water bathroom descaling, every
          service is delivered by trained technicians across Noida, Greater Noida, Ghaziabad, and Delhi.
        </p>
      </div>

      <div className="space-y-8">
        {SERVICES.map((service, idx) => (
          <motion.article
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, delay: idx % 2 === 0 ? 0 : 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-xl border border-[#DCE6E3] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#425955] mb-3">
                  <span className="font-semibold text-[#0F766E] tabular-nums">{service.number}.</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {service.duration}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                    {service.equipment}
                  </span>
                </div>

                <h2 className="font-['Bricolage_Grotesque'] text-2xl sm:text-3xl font-bold text-[#0B2A26] mb-3">
                  {service.name}
                </h2>
                <p className="text-sm sm:text-base text-[#425955] leading-relaxed mb-5">
                  {service.shortDesc}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#0B2A26] mb-6">
                  {service.details.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#DCE6E3]">
                <div>
                  <p className="text-xs text-[#425955]">
                    Market rate{' '}
                    <span className="line-through tabular-nums">
                      ₹{service.marketPrice.toLocaleString('en-IN')}
                    </span>{' '}
                    · <span className="font-semibold text-[#C26D08]">Save ₹500</span>
                  </p>
                  <p className="text-2xl font-bold text-[#0B2A26] tabular-nums">
                    ₹{service.startingPrice.toLocaleString('en-IN')}{' '}
                    <span className="text-xs font-normal text-[#425955]">{service.priceUnit}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(service.name)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Book {service.name.split(' ')[0]}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DCE6E3] hover:bg-[#F6F9F8] text-[#0B2A26] transition-colors"
                    aria-label={`Call ${BUSINESS_INFO.phoneDisplay} for ${service.name}`}
                  >
                    <Phone className="w-4 h-4 text-[#0F766E]" />
                  </a>
                  <a
                    href={`${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
                      `Hello, I want to book ${service.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white transition-colors"
                    aria-label={`WhatsApp for ${service.name}`}
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#E6F2F0] min-h-[240px] lg:min-h-full relative overflow-hidden">
              {service.image ? (
                <ImageWithFallback
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover"
                  fallbackTitle={service.name}
                />
              ) : (
                <div className="w-full h-full p-8 flex flex-col justify-between bg-gradient-to-br from-[#0B2A26] via-[#115E59] to-[#0F766E] text-white">
                  <p className="text-xs font-medium text-[#A7F3D0]">
                    Service {service.number} · Delhi NCR
                  </p>
                  <div className="space-y-3">
                    <h3 className="font-['Bricolage_Grotesque'] text-2xl font-bold leading-tight">
                      {service.name}
                    </h3>
                    <p className="text-sm text-[#DCE6E3] leading-relaxed">
                      Equipment: {service.equipment}
                    </p>
                    <p className="text-sm font-semibold text-[#FDE68A] tabular-nums">
                      Flat ₹500 lower than online app rates
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
