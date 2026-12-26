import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  ESTIMATOR_ADDONS,
  PACKAGES,
  PackageCategory,
} from '../data/siteData';
import { WhatsAppIcon } from './BrandIcons';

interface PackagesPageProps {
  onOpenEnquiry: (service?: string) => void;
}

const FILTER_TABS: { id: PackageCategory; label: string }[] = [
  { id: 'all', label: 'All Packages' },
  { id: 'full-home', label: 'Full Home' },
  { id: 'kitchen-bath', label: 'Kitchen & Bath' },
  { id: 'upholstery-floor', label: 'Sofa, Carpet & Floor' },
];

const HOME_BASES = [
  { id: '1bhk', label: '1 BHK', price: 3799, market: 4299 },
  { id: '2bhk', label: '2 BHK', price: 4499, market: 4999 },
  { id: '3bhk', label: '3 BHK', price: 5299, market: 5799 },
  { id: '4bhk', label: '4 BHK / Villa', price: 7399, market: 7899 },
  { id: 'custom', label: 'Only Add-ons', price: 0, market: 0 },
];

export function PackagesPage({ onOpenEnquiry }: PackagesPageProps) {
  const [category, setCategory] = useState<PackageCategory>('all');
  const [selectedBase, setSelectedBase] = useState('2bhk');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const filtered = useMemo(
    () => (category === 'all' ? PACKAGES : PACKAGES.filter((p) => p.category === category)),
    [category]
  );

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const base = HOME_BASES.find((b) => b.id === selectedBase) ?? HOME_BASES[1];
    const addons = ESTIMATOR_ADDONS.filter((a) => selectedAddons.includes(a.id));
    const ourTotal = base.price + addons.reduce((sum, a) => sum + a.unitPrice, 0);
    const marketTotal = base.market + addons.reduce((sum, a) => sum + a.marketAdd, 0);
    return {
      baseLabel: base.label,
      addonLabels: addons.map((a) => a.label),
      ourTotal,
      marketTotal,
      savings: Math.max(0, marketTotal - ourTotal),
    };
  }, [selectedBase, selectedAddons]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-[#C26D08]">
            Verified NCR Rate Comparison · Save ₹500 on Every Package
          </p>
          <h1 className="font-['Bricolage_Grotesque'] text-4xl sm:text-5xl font-bold tracking-tight text-[#0B2A26]">
            Honest Cleaning Packages, ₹500 Below Market Rates
          </h1>
          <p className="text-base text-[#425955] leading-relaxed">
            Every rate below is benchmarked against typical Noida &amp; Delhi NCR app pricing and
            reduced by a flat ₹500 — no hidden booking fees or surge pricing.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E6F2F0] rounded-lg self-start lg:self-auto"
          role="tablist"
          aria-label="Filter cleaning packages"
        >
          {FILTER_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.id)}
                className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#0B2A26]' : 'text-[#425955] hover:text-[#0B2A26]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="package-filter-bg"
                    className="absolute inset-0 bg-white rounded-md shadow-xs"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Packages Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((pkg) => (
            <article
              key={pkg.id}
              className={`flex flex-col justify-between bg-white rounded-xl border p-6 sm:p-7 transition-colors ${
                pkg.popular
                  ? 'border-[#0F766E] ring-1 ring-[#0F766E]/20'
                  : 'border-[#DCE6E3] hover:border-[#0F766E]/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#425955] mb-2">
                  <span>
                    {pkg.duration} · {pkg.teamSize}
                  </span>
                  {pkg.popular && (
                    <span className="font-semibold text-[#0F766E]">Most Booked</span>
                  )}
                </div>

                <h2 className="font-['Bricolage_Grotesque'] text-xl font-bold text-[#0B2A26] leading-snug">
                  {pkg.name}
                </h2>
                <p className="text-xs text-[#425955] mt-1 mb-5">{pkg.subtitle}</p>

                <div className="pb-5 mb-5 border-b border-[#DCE6E3]">
                  <div className="flex items-baseline gap-3">
                    <span className="font-['Bricolage_Grotesque'] text-4xl font-bold text-[#0B2A26] tabular-nums">
                      ₹{pkg.ourPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm text-[#6B7F7A] line-through tabular-nums">
                      ₹{pkg.marketPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#C26D08] mt-1 tabular-nums">
                    You save ₹{pkg.savings} compared to NCR online rates
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm text-[#0B2A26] mb-7">
                  {pkg.includes.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry(`${pkg.name} (₹${pkg.ourPrice.toLocaleString('en-IN')})`)
                  }
                  className="flex-1 py-2.5 px-4 rounded-md bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book Now
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DCE6E3] hover:bg-[#F6F9F8] text-[#0B2A26] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0F766E]" />
                </a>
                <a
                  href={`${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
                    `Hello, I want to book ${pkg.name} (₹${pkg.ourPrice}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp for ${pkg.name}`}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Interactive Price Estimator */}
      <section className="bg-white rounded-2xl border border-[#DCE6E3] p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#0F766E] mb-1">Custom Package Builder</p>
              <h2 className="font-['Bricolage_Grotesque'] text-2xl sm:text-3xl font-bold text-[#0B2A26]">
                Build Your Cleaning Estimate
              </h2>
              <p className="text-sm text-[#425955] mt-1">
                Pick your home size and optional services like sofa or carpet shampooing to see your instant total.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#0B2A26] mb-2.5">1. Select Home Size</p>
              <div className="flex flex-wrap gap-2">
                {HOME_BASES.map((base) => {
                  const active = selectedBase === base.id;
                  return (
                    <button
                      key={base.id}
                      type="button"
                      onClick={() => setSelectedBase(base.id)}
                      className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0B2A26] text-white border-[#0B2A26]'
                          : 'bg-[#F6F9F8] text-[#0B2A26] border-[#DCE6E3] hover:border-[#0F766E]'
                      }`}
                    >
                      {base.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#0B2A26] mb-2.5">2. Optional Add-Ons</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ESTIMATOR_ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex items-center justify-between gap-3 px-4 py-3 rounded-md border text-left transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#E6F2F0] border-[#0F766E] text-[#0B2A26]'
                          : 'bg-[#F6F9F8] border-[#DCE6E3] text-[#0B2A26] hover:border-[#0F766E]/60'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-medium leading-snug">{addon.label}</span>
                      <span className="text-xs font-bold text-[#0F766E] whitespace-nowrap tabular-nums">
                        +₹{addon.unitPrice}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0B2A26] text-white rounded-xl p-6 sm:p-7 space-y-5">
            <h3 className="font-['Bricolage_Grotesque'] text-xl font-bold">Estimated Quote</h3>

            <div className="space-y-2 text-sm border-b border-[#1D4B44] pb-4">
              <div className="flex justify-between">
                <span className="text-[#B9CEC9]">Base package</span>
                <span className="font-medium">{estimate.baseLabel}</span>
              </div>
              {estimate.addonLabels.length > 0 && (
                <div className="flex justify-between gap-4">
                  <span className="text-[#B9CEC9] shrink-0">Add-ons ({estimate.addonLabels.length})</span>
                  <span className="text-right text-xs text-[#DCE6E3]">
                    {estimate.addonLabels.join(', ')}
                  </span>
                </div>
              )}
              <div className="flex justify-between pt-2">
                <span className="text-[#B9CEC9]">Typical NCR Market Rate</span>
                <span className="line-through text-[#93B3AC] tabular-nums">
                  ₹{estimate.marketTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div>
              <p className="text-xs text-[#A7F3D0] mb-1">Home Cleaning Expert Total</p>
              <motion.p
                key={estimate.ourTotal}
                initial={{ opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-['Bricolage_Grotesque'] text-4xl font-bold tabular-nums"
              >
                ₹{estimate.ourTotal.toLocaleString('en-IN')}
              </motion.p>
              <p className="text-xs font-semibold text-[#FDE68A] mt-1 tabular-nums">
                Total Savings vs Market: ₹{estimate.savings.toLocaleString('en-IN')}
              </p>
            </div>

            <button
              type="button"
              disabled={estimate.ourTotal === 0}
              onClick={() =>
                onOpenEnquiry(
                  `Custom Estimate: ${estimate.baseLabel}${
                    estimate.addonLabels.length ? ` + ${estimate.addonLabels.length} add-ons` : ''
                  } (₹${estimate.ourTotal.toLocaleString('en-IN')})`
                )
              }
              className="w-full py-3 px-4 rounded-md bg-[#0F766E] hover:bg-[#115E59] disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Lock This Estimate
            </button>
          </div>
        </div>
      </section>

      <p className="text-xs text-[#425955] leading-relaxed">
        * Market benchmark prices reflect approximate baseline rates publicly listed by leading Delhi NCR
        cleaning platforms for furnished residences (Noida, Greater Noida, Ghaziabad, Delhi). Final price
        may vary slightly based on square footage, heavy post-renovation stains, or custom add-ons.
      </p>
    </div>
  );
}
