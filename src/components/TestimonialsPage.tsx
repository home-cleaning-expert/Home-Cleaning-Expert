import { FormEvent, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import {
  BUSINESS_INFO,
  INITIAL_TESTIMONIALS,
  SERVICE_OPTIONS,
  TestimonialItem,
} from '../data/siteData';

const STORAGE_KEY = 'hce_customer_reviews_v1';
const CITIES = ['All', 'Noida', 'Greater Noida', 'Ghaziabad', 'Delhi'] as const;

export function TestimonialsPage() {
  const [cityFilter, setCityFilter] = useState<(typeof CITIES)[number]>('All');
  const [reviews, setReviews] = useState<TestimonialItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as TestimonialItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial seeded stories
    }
    return INITIAL_TESTIMONIALS;
  });

  const [name, setName] = useState('');
  const [locality, setLocality] = useState('');
  const [city, setCity] = useState<TestimonialItem['city']>('Noida');
  const [service, setService] = useState('Home Deep Cleaning');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [formMsg, setFormMsg] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore quota errors
    }
  }, [reviews]);

  const filtered = useMemo(
    () => (cityFilter === 'All' ? reviews : reviews.filter((r) => r.city === cityFilter)),
    [cityFilter, reviews]
  );

  const avgRating = useMemo(() => {
    if (!reviews.length) return '5.0';
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const handleAddReview = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || quote.trim().length < 10) {
      setFormMsg('Please enter your name and a brief review (at least 10 characters).');
      return;
    }

    const next: TestimonialItem = {
      id: `u-${Date.now()}`,
      name: name.trim(),
      locality: locality.trim() || city,
      city,
      service,
      rating,
      date: new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }),
      quote: quote.trim(),
      outcome: `Verified customer review · ${city}`,
    };

    setReviews((prev) => [next, ...prev]);
    setCityFilter('All');
    setName('');
    setLocality('');
    setQuote('');
    setRating(5);
    setFormMsg('Thank you! Your review has been added.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      {/* Header + Rating Summary */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-[#0F766E]">Verified Customer Feedback</p>
          <h1 className="font-['Bricolage_Grotesque'] text-4xl sm:text-5xl font-bold tracking-tight text-[#0B2A26]">
            Real Homes, Spotless Results Across Delhi NCR
          </h1>
          <p className="text-base text-[#425955] leading-relaxed">
            Hear directly from families in Noida, Greater Noida, Ghaziabad, and Delhi who booked our
            deep cleaning, sofa shampooing, kitchen, and carpet care teams.
          </p>
        </div>

        <div className="bg-white border border-[#DCE6E3] rounded-xl px-6 py-4 flex items-center gap-4 shrink-0">
          <span className="font-['Bricolage_Grotesque'] text-4xl font-bold text-[#0B2A26] tabular-nums">
            {avgRating}
          </span>
          <div>
            <div className="flex items-center gap-0.5 text-[#C26D08]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <p className="text-xs text-[#425955] mt-0.5 tabular-nums">
              Based on {reviews.length} customer reviews
            </p>
          </div>
        </div>
      </div>

      {/* City Filter Bar */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E6F2F0] rounded-lg" role="tablist" aria-label="Filter testimonials by city">
        {CITIES.map((c) => {
          const active = cityFilter === c;
          return (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCityFilter(c)}
              className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active ? 'text-[#0B2A26]' : 'text-[#425955] hover:text-[#0B2A26]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="city-filter-bg"
                  className="absolute inset-0 bg-white rounded-md shadow-xs"
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                />
              )}
              <span className="relative z-10">{c}</span>
            </button>
          );
        })}
      </div>

      {/* Testimonial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <motion.blockquote
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-xl border border-[#DCE6E3] p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-0.5 text-[#C26D08]" aria-label={`${item.rating} stars`}>
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <span className="text-xs text-[#425955]">{item.date}</span>
              </div>
              <p className="text-sm text-[#0B2A26] leading-relaxed mb-4">“{item.quote}”</p>
              <p className="text-xs font-medium text-[#0F766E] mb-5">{item.outcome}</p>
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

      {/* Share a Review Form */}
      <section className="bg-white rounded-2xl border border-[#DCE6E3] p-6 sm:p-10">
        <div className="max-w-2xl mb-6">
          <h2 className="font-['Bricolage_Grotesque'] text-2xl sm:text-3xl font-bold text-[#0B2A26]">
            Share Your Cleaning Experience
          </h2>
          <p className="text-sm text-[#425955] mt-1">
            Booked {BUSINESS_INFO.name} recently? Leave your feedback below.
          </p>
        </div>

        <form onSubmit={handleAddReview} className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
          <div>
            <label htmlFor="rev-name" className="block text-xs font-medium text-[#0B2A26] mb-1">
              Your Name
            </label>
            <input
              id="rev-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Amit Singh"
              className="w-full px-3.5 py-2.5 text-sm bg-[#F6F9F8] border border-[#DCE6E3] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              required
            />
          </div>

          <div>
            <label htmlFor="rev-locality" className="block text-xs font-medium text-[#0B2A26] mb-1">
              Society / Sector
            </label>
            <input
              id="rev-locality"
              type="text"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              placeholder="e.g. Sector 123"
              className="w-full px-3.5 py-2.5 text-sm bg-[#F6F9F8] border border-[#DCE6E3] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
            />
          </div>

          <div>
            <label htmlFor="rev-city" className="block text-xs font-medium text-[#0B2A26] mb-1">
              City
            </label>
            <select
              id="rev-city"
              value={city}
              onChange={(e) => setCity(e.target.value as TestimonialItem['city'])}
              className="w-full px-3.5 py-2.5 text-sm bg-[#F6F9F8] border border-[#DCE6E3] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
            >
              {BUSINESS_INFO.areas.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="rev-service" className="block text-xs font-medium text-[#0B2A26] mb-1">
              Service Booked
            </label>
            <select
              id="rev-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#F6F9F8] border border-[#DCE6E3] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
            >
              {SERVICE_OPTIONS.slice(0, 8).map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <span className="block text-xs font-medium text-[#0B2A26] mb-1">Rating</span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} out of 5 stars`}
                  className="p-1 cursor-pointer"
                >
                  <Star
                    className={`w-6 h-6 transition-colors ${
                      star <= rating ? 'fill-[#C26D08] text-[#C26D08]' : 'text-[#DCE6E3]'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="rev-quote" className="block text-xs font-medium text-[#0B2A26] mb-1">
              Your Review
            </label>
            <textarea
              id="rev-quote"
              rows={3}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Tell neighbours about punctuality, cleaning quality, and pricing…"
              className="w-full px-3.5 py-2.5 text-sm bg-[#F6F9F8] border border-[#DCE6E3] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              required
            />
          </div>

          {formMsg && (
            <p className="sm:col-span-2 text-xs font-medium text-[#0F766E]">{formMsg}</p>
          )}

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-md bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Submit Review
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
