import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Bath,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Droplets,
  Flame,
  Grid2x2,
  Home,
  Layers,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
  ShieldCheck,
  Sofa,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  FAQS,
  IMAGES,
  INITIAL_TESTIMONIALS,
  PACKAGES,
  PageId,
  PackageCategory,
  SERVICES,
  ServiceIconKey,
  TEAM_MEMBERS,
  WORKFLOW_STEPS,
  WORK_COUNTERS,
} from '../data/siteData';
import { WhatsAppIcon } from './BrandIcons';
import { EnquiryForm } from './EnquiryForm';
import { ImageWithFallback } from './ImageWithFallback';

interface HomeSectionsProps {
  onNavigate: (page: PageId) => void;
  onOpenEnquiry: (service?: string) => void;
}

const SERVICE_ICON_MAP: Record<ServiceIconKey, typeof Home> = {
  home: Home,
  grid: Grid2x2,
  sparkles: Sparkles,
  layers: Layers,
  droplets: Droplets,
  flame: Flame,
  bath: Bath,
  sofa: Sofa,
};

const COUNTER_ICON_MAP = {
  homes: Home,
  team: Users,
  award: Award,
  map: MapPin,
};

const WORKFLOW_ICON_MAP = {
  phone: PhoneCall,
  clipboard: ClipboardCheck,
  spray: Sparkles,
  check: CheckCircle2,
};

const PACKAGE_TABS: { id: PackageCategory; label: string }[] = [
  { id: 'all', label: 'All Packages' },
  { id: 'full-home', label: 'Full Home' },
  { id: 'kitchen-bath', label: 'Kitchen & Bath' },
  { id: 'upholstery-floor', label: 'Sofa & Carpet' },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export function HomeSections({ onNavigate, onOpenEnquiry }: HomeSectionsProps) {
  const [pkgTab, setPkgTab] = useState<PackageCategory>('all');
  const [openFaq, setOpenFaq] = useState<string>(FAQS[0].id);

  const visiblePackages = useMemo(() => {
    const list = pkgTab === 'all' ? PACKAGES.slice(0, 6) : PACKAGES.filter((p) => p.category === pkgTab);
    return list;
  }, [pkgTab]);

  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1. ABOUT US SECTION */}
      <section id="about-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-xl overflow-hidden bg-[#DCE6E3] aspect-[4/3]"
          >
            <ImageWithFallback
              src={IMAGES.aboutTeam}
              alt="Home Cleaning Expert uniformed team in Noida"
              className="w-full h-full object-cover"
              fallbackTitle="Home Cleaning Expert Team"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E]">
              <ShieldCheck className="w-4 h-4" />
              About Us
            </p>
            <h2 className="font-['Bricolage_Grotesque'] text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2A26]">
              Trusted Home Cleaning Expert Serving Noida &amp; Delhi NCR
            </h2>
            <p className="text-base text-[#425955] leading-relaxed">
              From our Sector 123, Noida base, our trained and background-verified team provides
              complete home deep cleaning, tile &amp; floor scrubbing, carpet shampooing, kitchen,
              bathroom, and sofa cleaning across Noida, Greater Noida, Ghaziabad, and Delhi — always
              priced ₹500 below standard online app rates.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-[#0B2A26]">
              {[
                'Eco-safe & child-friendly solutions',
                'Single-disc rotary scrubbers',
                'Same-day arrival (7 AM – 8 PM)',
                'Pay only after final inspection',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2.5 text-sm text-[#425955] pt-1">
              <MapPin className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" />
              <span>{BUSINESS_INFO.address}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href={BUSINESS_INFO.whatsappPresetHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp
              </a>
              <button
                type="button"
                onClick={() => go('about')}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-[#0B2A26] hover:text-[#0F766E] cursor-pointer"
              >
                More About Us
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. WORK COUNTER SECTION */}
      <section className="bg-[#0B2A26] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {WORK_COUNTERS.map((counter, idx) => {
              const Icon = COUNTER_ICON_MAP[counter.icon];
              return (
                <motion.div
                  key={counter.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-start gap-2 border-l border-[#1E4A44] pl-5 first:border-l-0 first:pl-0"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0F766E]/35 text-[#5EEAD4] flex items-center justify-center mb-1">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="font-['Bricolage_Grotesque'] text-3xl sm:text-4xl font-bold text-white leading-none">
                    <AnimatedCounter target={counter.target} suffix={counter.suffix} />
                  </p>
                  <p className="text-sm font-semibold text-[#E6F2F0]">{counter.label}</p>
                  <p className="text-xs text-[#93B3AC] leading-snug">{counter.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. IMAGE-BASED SECTION-WISE SERVICES (All 8 Services with Real Photos & Icons) */}
      <section id="services-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] mb-2">
              <Sparkles className="w-4 h-4" />
              Our Services
            </p>
            <h2 className="font-['Bricolage_Grotesque'] text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2A26]">
              Complete Home Cleaning Services with Real Results
            </h2>
          </div>
          <button
            type="button"
            onClick={() => go('services')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] whitespace-nowrap cursor-pointer"
          >
            View Detailed Checklist
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => {
            const ServiceIcon = SERVICE_ICON_MAP[service.icon];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white rounded-xl border border-[#DCE6E3] overflow-hidden flex flex-col justify-between group hover:border-[#0F766E] transition-colors"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E6F2F0]">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      fallbackTitle={service.name}
                    />
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <div className="w-9 h-9 rounded-lg bg-[#E6F2F0] text-[#0F766E] flex items-center justify-center shrink-0">
                        <ServiceIcon className="w-4 h-4" />
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs text-[#425955] tabular-nums">
                        <Clock className="w-3.5 h-3.5" />
                        {service.duration}
                      </span>
                    </div>

                    <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-[#0B2A26] mb-1.5">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#425955] leading-relaxed line-clamp-2">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#DCE6E3]/80 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-xs text-[#6B7F7A] line-through tabular-nums mr-1.5">
                        ₹{service.marketPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="font-bold text-lg text-[#0B2A26] tabular-nums">
                        ₹{service.startingPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#C26D08]">Save ₹500</span>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(service.name)}
                      className="col-span-1 py-2 px-2 rounded-md bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Book
                    </button>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="flex items-center justify-center gap-1 py-2 px-2 rounded-md border border-[#DCE6E3] hover:bg-[#F6F9F8] text-[#0B2A26] text-xs font-medium transition-colors"
                      aria-label={`Call for ${service.name}`}
                    >
                      <Phone className="w-3.5 h-3.5 text-[#0F766E]" />
                      Call
                    </a>
                    <a
                      href={`${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
                        `Hello, I want to enquire about ${service.name}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 py-2 px-2 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-medium transition-colors"
                      aria-label={`WhatsApp for ${service.name}`}
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      Chat
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 4. WORK FLOW SECTION */}
      <section className="bg-white border-y border-[#DCE6E3] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] mb-2">
              <ClipboardCheck className="w-4 h-4" />
              Work Flow
            </p>
            <h2 className="font-['Bricolage_Grotesque'] text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2A26]">
              Simple 4-Step Cleaning Process
            </h2>
            <p className="text-sm sm:text-base text-[#425955] mt-2">
              Hassle-free scheduling from enquiry to spotless final handover.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((item, idx) => {
              const Icon = WORKFLOW_ICON_MAP[item.icon];
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="relative bg-[#F6F9F8] rounded-xl border border-[#DCE6E3] p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-lg bg-[#0F766E] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-['Bricolage_Grotesque'] text-2xl font-bold text-[#DCE6E3] tabular-nums">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-[#0B2A26]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#425955] leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. TEAM SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] mb-2">
              <Users className="w-4 h-4" />
              Our Team
            </p>
            <h2 className="font-['Bricolage_Grotesque'] text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2A26]">
              Meet Our Verified Cleaning Specialists
            </h2>
          </div>
          <p className="text-sm text-[#425955] max-w-sm">
            Trained, uniformed professionals carrying commercial machines to your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-xl border border-[#DCE6E3] overflow-hidden group"
            >
              <div className="aspect-[3/4] overflow-hidden bg-[#E6F2F0]">
                <ImageWithFallback
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  fallbackTitle={member.name}
                />
              </div>
              <div className="p-5 space-y-1">
                <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-[#0B2A26]">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-[#0F766E]">{member.role}</p>
                <p className="text-xs text-[#425955]">{member.experience}</p>
                <p className="text-xs text-[#425955] pt-2 border-t border-[#DCE6E3]/80 mt-2">
                  {member.specialty}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 6. PACKAGES SECTION */}
      <section id="packages-section" className="bg-white border-y border-[#DCE6E3] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C26D08] mb-2">
                <Award className="w-4 h-4" />
                Packages · ₹500 Less Than NCR Market Rates
              </p>
              <h2 className="font-['Bricolage_Grotesque'] text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2A26]">
                Affordable Cleaning Packages
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E6F2F0] rounded-lg" role="tablist">
                {PACKAGE_TABS.map((tab) => {
                  const active = pkgTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPkgTab(tab.id)}
                      className={`relative px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active ? 'text-[#0B2A26]' : 'text-[#425955] hover:text-[#0B2A26]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="home-pkg-tab"
                          className="absolute inset-0 bg-white rounded-md shadow-xs"
                          transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => go('packages')}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#0F766E] hover:text-[#115E59] whitespace-nowrap cursor-pointer"
              >
                Full Estimator
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePackages.map((pkg) => (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between p-6 rounded-xl border bg-[#F6F9F8] ${
                  pkg.popular ? 'border-[#0F766E]' : 'border-[#DCE6E3]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#425955] mb-1.5">
                    <span>
                      {pkg.duration} · {pkg.teamSize}
                    </span>
                    {pkg.popular && (
                      <span className="font-semibold text-[#0F766E]">Popular</span>
                    )}
                  </div>
                  <h3 className="font-['Bricolage_Grotesque'] text-xl font-bold text-[#0B2A26]">
                    {pkg.name}
                  </h3>
                  <div className="flex items-baseline gap-2.5 mt-3">
                    <span className="font-['Bricolage_Grotesque'] text-3xl font-bold text-[#0B2A26] tabular-nums">
                      ₹{pkg.ourPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm text-[#6B7F7A] line-through tabular-nums">
                      ₹{pkg.marketPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#C26D08] mb-4 tabular-nums">
                    Save ₹{pkg.savings} vs NCR market rate
                  </p>

                  <ul className="space-y-2 text-sm text-[#425955] mb-6">
                    {pkg.includes.slice(0, 4).map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(pkg.serviceValue)}
                    className="col-span-2 py-2.5 px-3 rounded-md bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Book Package
                  </button>
                  <a
                    href={`${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
                      `Hello, I want to book ${pkg.name} (₹${pkg.ourPrice}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 py-2.5 px-2 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors"
                    aria-label={`WhatsApp to book ${pkg.name}`}
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <section id="testimonials-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] mb-2">
              <Star className="w-4 h-4 fill-[#C26D08] text-[#C26D08]" />
              Testimonials
            </p>
            <h2 className="font-['Bricolage_Grotesque'] text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2A26]">
              What Our Customers Say
            </h2>
          </div>
          <button
            type="button"
            onClick={() => go('testimonials')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] whitespace-nowrap cursor-pointer"
          >
            See All Reviews &amp; Add Yours
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INITIAL_TESTIMONIALS.slice(0, 6).map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-xl border border-[#DCE6E3] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-0.5 text-[#C26D08]">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-[#425955]">{item.date}</span>
                </div>
                <p className="text-sm text-[#0B2A26] leading-relaxed mb-4">“{item.quote}”</p>
                <p className="text-xs font-medium text-[#0F766E] mb-4">{item.outcome}</p>
              </div>
              <footer className="pt-4 border-t border-[#DCE6E3]">
                <p className="text-sm font-bold text-[#0B2A26]">{item.name}</p>
                <p className="text-xs text-[#425955] mt-0.5">
                  {item.locality}, {item.city} · {item.service}
                </p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* 8. BOTTOM ENQUIRY FORM SECTION */}
      <section id="enquiry-section" className="bg-[#E6F2F0] border-y border-[#DCE6E3] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 bg-[#0B2A26] text-white rounded-xl p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A7F3D0]">
                  <PhoneCall className="w-4 h-4" />
                  Book Direct Today
                </p>
                <h2 className="font-['Bricolage_Grotesque'] text-3xl sm:text-4xl font-bold tracking-tight">
                  Get a Spotless Home Quote in 15 Minutes
                </h2>
                <p className="text-sm sm:text-base text-[#B9CEC9] leading-relaxed">
                  Reach our Noida team directly via Call, WhatsApp, or the Enquiry Form for Noida,
                  Greater Noida, Ghaziabad, and Delhi.
                </p>
              </div>

              <div className="space-y-3.5 text-sm">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-center gap-3 text-white hover:text-[#5EEAD4] transition-colors tabular-nums"
                >
                  <Phone className="w-5 h-5 text-[#5EEAD4] shrink-0" />
                  <span className="font-semibold">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-center gap-3 text-white hover:text-[#5EEAD4] transition-colors break-all"
                >
                  <Mail className="w-5 h-5 text-[#5EEAD4] shrink-0" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
                <p className="flex items-start gap-3 text-[#DCE6E3] leading-relaxed">
                  <MapPin className="w-5 h-5 text-[#5EEAD4] shrink-0 mt-0.5" />
                  <span>{BUSINESS_INFO.address}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
                <a
                  href={BUSINESS_INFO.whatsappPresetHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp Chat
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white rounded-xl border border-[#DCE6E3] p-7 sm:p-10 flex items-center">
              <div className="w-full">
                <EnquiryForm
                  title="Send Enquiry"
                  subtitle="Enquiries go straight to growthbusinesscompany@gmail.com."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section id="faq-section" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="text-center mb-10 space-y-2">
          <p className="text-sm font-semibold text-[#0F766E]">FAQ</p>
          <h2 className="font-['Bricolage_Grotesque'] text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2A26]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#425955]">
            Clear answers about our pricing, tools, drying times, and NCR coverage.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-xl border border-[#DCE6E3] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F6F9F8] transition-colors"
                >
                  <span className="font-['Bricolage_Grotesque'] text-base sm:text-lg font-semibold text-[#0B2A26]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0F766E] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-5 pt-1 text-sm text-[#425955] leading-relaxed border-t border-[#DCE6E3]/60">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
