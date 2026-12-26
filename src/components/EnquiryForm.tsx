import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Mail, Phone, Send, User, X } from 'lucide-react';
import { BUSINESS_INFO, SERVICE_OPTIONS } from '../data/siteData';
import { WhatsAppIcon } from './BrandIcons';

interface EnquiryFormProps {
  defaultService?: string;
  compact?: boolean;
  onSuccessClose?: () => void;
  title?: string;
  subtitle?: string;
}

interface SubmittedEnquiry {
  name: string;
  phone: string;
  service: string;
}

export function EnquiryForm({
  defaultService = 'Home Deep Cleaning',
  compact = false,
  onSuccessClose,
  title = 'Get Free Callback',
  subtitle = 'Share Name, Number & Service for ₹500 lower direct rates.',
}: EnquiryFormProps) {
  const safeDefault = SERVICE_OPTIONS.includes(defaultService)
    ? defaultService
    : 'Home Deep Cleaning';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(safeDefault);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);

  useEffect(() => {
    if (SERVICE_OPTIONS.includes(defaultService)) {
      setService(defaultService);
    }
  }, [defaultService]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = name.trim();
    const cleanedPhone = phone.replace(/[^\d]/g, '');

    if (cleanedName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit number.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      await fetch(`https://formsubmit.co/ajax/${BUSINESS_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Enquiry: ${service} — ${cleanedName}`,
          _template: 'table',
          Name: cleanedName,
          Phone: `+91 ${cleanedPhone.slice(-10)}`,
          Service: service,
          Source: 'Home Cleaning Expert Website',
        }),
      });
    } catch {
      // Fallback buttons let user send instantly on WhatsApp / Gmail
    }

    setSubmitting(false);
    setSubmitted({
      name: cleanedName,
      phone: cleanedPhone.slice(-10),
      service,
    });
  };

  if (submitted) {
    const mailSubject = encodeURIComponent(`Cleaning Enquiry: ${submitted.service}`);
    const mailBody = encodeURIComponent(
      `Hello Home Cleaning Expert,\n\nName: ${submitted.name}\nPhone: +91 ${submitted.phone}\nService: ${submitted.service}\n\nPlease share availability and quote.`
    );
    const waText = encodeURIComponent(
      `Hello Home Cleaning Expert,\nName: ${submitted.name}\nPhone: +91 ${submitted.phone}\nService: ${submitted.service}`
    );

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#E6F2F0] text-[#0F766E] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-[#0B2A26]">
              Enquiry Sent!
            </h3>
            <p className="text-xs text-[#425955]">
              {submitted.name} · {submitted.service}
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#425955] leading-relaxed">
          Thank you! Your enquiry is directed to{' '}
          <span className="font-semibold text-[#0B2A26] break-all">{BUSINESS_INFO.email}</span>. You
          can also message or email instantly:
        </p>

        <div className="space-y-2">
          <a
            href={`${BUSINESS_INFO.whatsappHref}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Send on WhatsApp
          </a>
          <a
            href={`mailto:${BUSINESS_INFO.email}?subject=${mailSubject}&body=${mailBody}`}
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-md border border-[#DCE6E3] hover:bg-[#F6F9F8] text-[#0B2A26] text-sm font-medium transition-colors"
          >
            <Mail className="w-4 h-4" />
            Open in Gmail
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setName('');
              setPhone('');
              if (onSuccessClose) onSuccessClose();
            }}
            className="w-full py-1.5 text-xs font-medium text-[#425955] hover:text-[#0B2A26] cursor-pointer"
          >
            {onSuccessClose ? 'Close popup' : 'New enquiry'}
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="space-y-1">
        <h3
          className={`font-['Bricolage_Grotesque'] font-bold text-[#0B2A26] leading-tight ${
            compact ? 'text-xl' : 'text-2xl'
          }`}
        >
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-[#425955] leading-snug">{subtitle}</p>
      </div>

      <div className="space-y-3">
        <div>
          <label
            htmlFor={`enq-name-${compact ? 'c' : 'm'}`}
            className="block text-xs font-medium text-[#0B2A26] mb-1"
          >
            Name
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-[#6B7F7A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id={`enq-name-${compact ? 'c' : 'm'}`}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              autoComplete="name"
              className="w-full pl-9 pr-3.5 py-2.5 text-sm text-[#0B2A26] bg-[#F6F9F8] border border-[#DCE6E3] rounded-md placeholder:text-[#78908B] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E]"
              required
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={`enq-phone-${compact ? 'c' : 'm'}`}
            className="block text-xs font-medium text-[#0B2A26] mb-1"
          >
            Number
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-[#6B7F7A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id={`enq-phone-${compact ? 'c' : 'm'}`}
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit mobile number"
              autoComplete="tel"
              className="w-full pl-9 pr-3.5 py-2.5 text-sm text-[#0B2A26] bg-[#F6F9F8] border border-[#DCE6E3] rounded-md placeholder:text-[#78908B] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E] tabular-nums"
              required
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={`enq-service-${compact ? 'c' : 'm'}`}
            className="block text-xs font-medium text-[#0B2A26] mb-1"
          >
            Services
          </label>
          <select
            id={`enq-service-${compact ? 'c' : 'm'}`}
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm text-[#0B2A26] bg-[#F6F9F8] border border-[#DCE6E3] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E]"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p className="text-xs font-medium text-[#B91C1C]" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="space-y-2.5">
        <button
          type="submit"
          disabled={submitting}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#0F766E] hover:bg-[#115E59] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          {submitting ? 'Sending…' : 'Send Enquiry'}
        </button>

        <div className="grid grid-cols-2 gap-2">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-md border border-[#DCE6E3] hover:bg-[#F6F9F8] text-[#0B2A26] text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#0F766E]" />
            Call Now
          </a>
          <a
            href={BUSINESS_INFO.whatsappPresetHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </form>
  );
}

interface EnquiryModalProps {
  open: boolean;
  defaultService: string;
  onClose: () => void;
}

export function EnquiryModal({ open, defaultService, onClose }: EnquiryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-heading"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#071D1A]/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-white rounded-xl border border-[#DCE6E3] shadow-2xl p-6 sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enquiry form"
              className="absolute top-4 right-4 w-8 h-8 rounded-md flex items-center justify-center text-[#425955] hover:bg-[#F6F9F8] hover:text-[#0B2A26] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div id="enquiry-modal-heading" className="sr-only">
              Book cleaning service
            </div>

            <EnquiryForm
              defaultService={defaultService}
              onSuccessClose={onClose}
              title="Book Your Cleaning Slot"
              subtitle="Instant callback sent straight to growthbusinesscompany@gmail.com."
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
