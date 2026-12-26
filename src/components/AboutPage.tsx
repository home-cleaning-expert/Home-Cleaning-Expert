import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/siteData';
import { EnquiryForm } from './EnquiryForm';
import { ImageWithFallback } from './ImageWithFallback';

export function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Intro Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-5"
        >
          <p className="text-sm font-semibold text-[#0F766E]">About Us · Sector 123, Noida</p>
          <h1 className="font-['Bricolage_Grotesque'] text-4xl sm:text-5xl font-bold tracking-tight text-[#0B2A26]">
            Direct, Dependable Home Cleaning Without App Markups
          </h1>
          <p className="text-base text-[#425955] leading-relaxed">
            <strong>{BUSINESS_INFO.name}</strong> started with a simple promise for Delhi NCR
            homeowners: deliver the exact same machine-assisted deep cleaning, sofa shampooing, and
            sanitization quality as large booking apps — at a fair direct price that stays ₹500 lower
            on every major package.
          </p>
          <p className="text-base text-[#425955] leading-relaxed">
            Operating out of Unnati Vihar, Ambedkar City in Sector 123, Noida, our uniformed crews
            travel daily with commercial wet/dry vacuums, single-disc floor scrubbers, steam units,
            and child- and pet-safe solutions to homes across Noida, Greater Noida, Ghaziabad, and Delhi.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 rounded-xl overflow-hidden bg-[#DCE6E3] aspect-[4/3]"
        >
          <ImageWithFallback
            src={IMAGES.aboutTeam}
            alt="Home Cleaning Expert team smiling with cleaning equipment inside a sunlit apartment"
            className="w-full h-full object-cover"
            fallbackTitle="Home Cleaning Expert Team"
          />
        </motion.div>
      </div>

      {/* Standards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#DCE6E3] bg-white rounded-xl overflow-hidden">
        {[
          {
            icon: ShieldCheck,
            title: 'Trained & Verified Staff',
            desc: 'Uniformed technicians trained in marble polishing, fabric sofa shampooing, kitchen degreasing, and bathroom glass descaling.',
          },
          {
            icon: Clock,
            title: 'On-Time Daily Dispatch',
            desc: 'Available 7 days a week from 7:00 AM to 8:00 PM with quick response times across Noida, Greater Noida, Ghaziabad, and Delhi.',
          },
          {
            icon: MapPin,
            title: 'Local Noida Support',
            desc: 'No call-center runarounds. Speak straight to our supervisor on +91 9911603614 for quotes, scheduling, or follow-up care.',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="p-7 border-r border-b border-[#DCE6E3] space-y-3">
              <Icon className="w-6 h-6 text-[#0F766E]" strokeWidth={1.75} aria-hidden="true" />
              <h2 className="font-['Bricolage_Grotesque'] text-xl font-bold text-[#0B2A26]">
                {item.title}
              </h2>
              <p className="text-sm text-[#425955] leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Contact & Enquiry Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 bg-[#0B2A26] text-white rounded-xl p-7 sm:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <p className="text-sm font-medium text-[#A7F3D0]">Visit or Contact Our Office</p>
            <h2 className="font-['Bricolage_Grotesque'] text-3xl font-bold tracking-tight">
              Serving Every Locality in Delhi NCR
            </h2>
            <p className="text-sm text-[#B9CEC9] leading-relaxed">
              Call us directly or send an enquiry to our official business Gmail for instant slot
              confirmation and transparent pricing.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex items-start gap-3 hover:text-[#5EEAD4] transition-colors tabular-nums"
            >
              <Phone className="w-5 h-5 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="flex items-start gap-3 hover:text-[#5EEAD4] transition-colors break-all"
            >
              <Mail className="w-5 h-5 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
              <span>{BUSINESS_INFO.email}</span>
            </a>
            <p className="flex items-start gap-3 leading-relaxed text-[#DCE6E3]">
              <MapPin className="w-5 h-5 shrink-0 text-[#5EEAD4] mt-0.5" aria-hidden="true" />
              <span>{BUSINESS_INFO.address}</span>
            </p>
          </div>

          <div className="pt-5 border-t border-[#1D4B44] grid grid-cols-2 gap-3 text-sm font-medium text-[#DCE6E3]">
            {BUSINESS_INFO.areas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-xl border border-[#DCE6E3] p-7 sm:p-10">
          <EnquiryForm
            title="Send a Direct Enquiry"
            subtitle="Requests go straight to growthbusinesscompany@gmail.com with a fast callback."
          />
        </div>
      </section>
    </div>
  );
}
