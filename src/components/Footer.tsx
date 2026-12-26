import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, PageId } from '../data/siteData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenEnquiry: (service?: string) => void;
}

export function Footer({ onNavigate, onOpenEnquiry }: FooterProps) {
  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B2A26] text-[#DCE6E3] border-t border-[#16403A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-['Bricolage_Grotesque'] text-2xl font-bold text-white tracking-tight">
              {BUSINESS_INFO.name}
            </h2>
            <p className="text-sm leading-relaxed text-[#B9CEC9] max-w-sm">
              Professional home deep cleaning, tile &amp; floor scrubbing, carpet shampooing, kitchen,
              bathroom, and sofa cleaning across Noida, Greater Noida, Ghaziabad, and Delhi.
            </p>
            <p className="text-xs text-[#93B3AC]">{BUSINESS_INFO.hours}</p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Pages</h3>
            <ul className="space-y-2 text-sm text-[#B9CEC9]">
              <li>
                <button type="button" onClick={() => go('home')} className="hover:text-white transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('services')} className="hover:text-white transition-colors cursor-pointer">
                  Services
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('packages')} className="hover:text-white transition-colors cursor-pointer">
                  Packages
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('testimonials')} className="hover:text-white transition-colors cursor-pointer">
                  Testimonials
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('about')} className="hover:text-white transition-colors cursor-pointer">
                  About Us
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Core Services</h3>
            <ul className="space-y-2 text-sm text-[#B9CEC9]">
              {[
                'Home Deep Cleaning',
                'Tile Cleaning',
                'Floor Cleaning',
                'Carpet Shampoo Cleaning',
                'Kitchen Cleaning',
                'Bathroom Cleaning',
                'Sofa Cleaning',
              ].map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(service)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <div className="space-y-3 text-sm text-[#B9CEC9]">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-start gap-2.5 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="flex items-start gap-2.5 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#16403A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#93B3AC]">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Serving Noida · Greater Noida · Ghaziabad · Delhi</p>
        </div>
      </div>
    </footer>
  );
}
